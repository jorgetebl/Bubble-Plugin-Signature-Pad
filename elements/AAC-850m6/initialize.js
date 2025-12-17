function(instance, context) {
    if (!instance || !instance.canvas) {
        console.error('Signature Pad: Invalid instance or canvas');
        return;
    }

    if (!instance.data) {
        instance.data = {};
    }

    // Create container
    const container = document.createElement('div');
    container.className = 'signature-pad-container';
    container.style.cssText = `
        width: 100%;
        height: 100%;
        position: relative;
        display: flex;
        flex-direction: column;
    `;

    // Create canvas wrapper
    const canvasWrapper = document.createElement('div');
    canvasWrapper.className = 'signature-canvas-wrapper';
    canvasWrapper.style.cssText = `
        flex: 1;
        position: relative;
        border: 2px solid #e5e7eb;
        border-radius: 8px;
        overflow: hidden;
    `;

    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.className = 'signature-canvas';
    canvas.style.cssText = `
        width: 100%;
        height: 100%;
        display: block;
        touch-action: none;
    `;

    // Placeholder text
    const placeholder = document.createElement('div');
    placeholder.className = 'signature-placeholder';
    placeholder.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #9ca3af;
        font-size: 14px;
        pointer-events: none;
        user-select: none;
    `;
    placeholder.textContent = 'Sign here';

    // Clear button
    const clearBtn = document.createElement('button');
    clearBtn.className = 'signature-clear-btn';
    clearBtn.innerHTML = '✕ Clear';
    clearBtn.style.cssText = `
        position: absolute;
        top: 8px;
        right: 8px;
        padding: 6px 12px;
        background: #ef4444;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 12px;
        cursor: pointer;
        opacity: 0.8;
        transition: opacity 0.2s;
        z-index: 10;
    `;

    clearBtn.addEventListener('mouseenter', () => clearBtn.style.opacity = '1');
    clearBtn.addEventListener('mouseleave', () => clearBtn.style.opacity = '0.8');
    clearBtn.addEventListener('click', () => clearSignature(instance));

    canvasWrapper.appendChild(canvas);
    canvasWrapper.appendChild(placeholder);
    canvasWrapper.appendChild(clearBtn);
    container.appendChild(canvasWrapper);
    instance.canvas.append(container);

    instance.data.canvas = canvas;
    instance.data.placeholder = placeholder;
    instance.data.clearBtn = clearBtn;
    instance.data.canvasWrapper = canvasWrapper;

    // Load signature_pad library
    if (!window.SignaturePad) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/signature_pad@4.2.0/dist/signature_pad.umd.min.js';
        script.onload = () => {
            initSignaturePad(instance);
        };
        document.head.appendChild(script);
    } else {
        initSignaturePad(instance);
    }
}

function initSignaturePad(instance) {
    const canvas = instance.data.canvas;
    
    // Set canvas size
    function resizeCanvas() {
        const ratio = Math.max(window.devicePixelRatio || 1, 1);
        const wrapper = instance.data.canvasWrapper;
        canvas.width = wrapper.offsetWidth * ratio;
        canvas.height = wrapper.offsetHeight * ratio;
        canvas.getContext('2d').scale(ratio, ratio);
        
        if (instance.data.signaturePad) {
            instance.data.signaturePad.clear();
        }
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize SignaturePad
    const signaturePad = new SignaturePad(canvas, {
        backgroundColor: instance.data.backgroundColor || 'rgb(255, 255, 255)',
        penColor: instance.data.penColor || 'rgb(0, 0, 0)',
        minWidth: instance.data.penWidth || 2,
        maxWidth: (instance.data.penWidth || 2) + 1
    });

    instance.data.signaturePad = signaturePad;

    // Event listeners
    signaturePad.addEventListener('beginStroke', () => {
        instance.data.placeholder.style.display = 'none';
        instance.triggerEvent('on_begin');
    });

    signaturePad.addEventListener('endStroke', () => {
        updateSignatureState(instance);
        instance.triggerEvent('on_end');
        instance.triggerEvent('on_signature_change');
    });

    // Store functions for actions
    instance.data.clearSignature = () => clearSignature(instance);
    instance.data.getSignature = () => getSignature(instance);
}

function clearSignature(instance) {
    if (instance.data.signaturePad) {
        instance.data.signaturePad.clear();
        instance.data.placeholder.style.display = 'block';
        instance.publishState('signature_data_url', '');
        instance.publishState('is_empty', true);
        instance.publishState('has_signature', false);
        instance.triggerEvent('on_signature_cleared');
    }
}

function updateSignatureState(instance) {
    if (instance.data.signaturePad) {
        const isEmpty = instance.data.signaturePad.isEmpty();
        instance.publishState('is_empty', isEmpty);
        instance.publishState('has_signature', !isEmpty);
        
        if (!isEmpty) {
            const format = instance.data.exportFormat || 'png';
            let dataUrl;
            
            if (format === 'svg') {
                dataUrl = instance.data.signaturePad.toDataURL('image/svg+xml');
            } else if (format === 'jpeg') {
                dataUrl = instance.data.signaturePad.toDataURL('image/jpeg');
            } else {
                dataUrl = instance.data.signaturePad.toDataURL('image/png');
            }
            
            instance.publishState('signature_data_url', dataUrl);
        }
    }
}

function getSignature(instance) {
    updateSignatureState(instance);
    return instance.data.signaturePad ? !instance.data.signaturePad.isEmpty() : false;
}


