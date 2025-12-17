function(instance, context) {
    if (instance.data && instance.data.signaturePad) {
        instance.data.signaturePad.off();
    }
    if (instance.data) {
        instance.data = {};
    }
}


