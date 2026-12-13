import { MimeTypeFactory } from '@readynode/server/ResourceLoader';

describe('TestServerMimeTypeFactory', () => {
    it('Test_Mime_Type_Factory_Par_Defaut', () => {
        const mime_type_factory = new MimeTypeFactory();
        expect(mime_type_factory.getMimeType().getExtension()).toBe('');
        expect(mime_type_factory.getMimeType().getMimeType()).toBe('');
    });

    it('Test_Erreur_Mime_Type_Introuvable', () => {
        expect(() => {
            new MimeTypeFactory('inconnu');
        }).toThrow('Le type mime est introuvable.');
    });

    it('Test_Mime_Type_Ts_Trouve', () => {
        const mime_type_factory = new MimeTypeFactory('.ts');
        expect(mime_type_factory.getMimeType().getExtension()).toBe('.ts');
        expect(mime_type_factory.getMimeType().getMimeType()).toBe('text/typescript');
    });
});
