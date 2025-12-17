function(instance, properties) {
    const container = document.createElement('div');
    container.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: ${properties.background_color || '#ffffff'};
        border: 2px solid ${properties.border_color || '#e5e7eb'};
        border-radius: 8px;
        position: relative;
    `;

    const placeholder = document.createElement('div');
    placeholder.style.cssText = `
        color: #9ca3af;
        font-size: 14px;
    `;
    placeholder.textContent = properties.placeholder_text || 'Sign here';

    // Sample signature line
    const signatureLine = document.createElement('div');
    signatureLine.style.cssText = `
        position: absolute;
        bottom: 20px;
        left: 20px;
        right: 20px;
        height: 2px;
        background: linear-gradient(90deg, ${properties.pen_color || '#000'} 0%, ${properties.pen_color || '#000'} 70%, transparent 100%);
        opacity: 0.3;
    `;

    container.appendChild(placeholder);
    container.appendChild(signatureLine);
    instance.canvas.append(container);
}


