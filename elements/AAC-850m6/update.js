function(instance, properties, context) {
    instance.data.penColor = properties.pen_color || '#000000';
    instance.data.penWidth = properties.pen_width || 2;
    instance.data.backgroundColor = properties.background_color || '#ffffff';
    instance.data.showClearButton = properties.show_clear_button !== false;
    instance.data.placeholderText = properties.placeholder_text || 'Sign here';
    instance.data.borderColor = properties.border_color || '#e5e7eb';
    instance.data.exportFormat = properties.export_format || 'png';

    // Update placeholder
    if (instance.data.placeholder) {
        instance.data.placeholder.textContent = instance.data.placeholderText;
    }

    // Update clear button visibility
    if (instance.data.clearBtn) {
        instance.data.clearBtn.style.display = instance.data.showClearButton ? 'block' : 'none';
    }

    // Update canvas wrapper border
    if (instance.data.canvasWrapper) {
        instance.data.canvasWrapper.style.borderColor = instance.data.borderColor;
        instance.data.canvasWrapper.style.backgroundColor = instance.data.backgroundColor;
    }

    // Update signature pad if initialized
    if (instance.data.signaturePad) {
        instance.data.signaturePad.penColor = instance.data.penColor;
        instance.data.signaturePad.minWidth = instance.data.penWidth;
        instance.data.signaturePad.maxWidth = instance.data.penWidth + 1;
    }
}


