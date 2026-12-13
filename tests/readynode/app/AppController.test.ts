import AppController from '@readynode/app/AppController';

describe('TestAppController', () => {
    it('Test_Erreur_Nombre_Arguments_Incorrect', () => {
        expect(() => {
            new AppController([]);
        }).toThrow("Le nombre d'arguments est incorrect.");
    });

    it('Test_Erreur_Module_Introuvable', () => {
        expect(() => {
            new AppController(['inconnu']);
        }).toThrow('Le module est introuvable.');
    });

    it('Test_Erreur_Server_Nombre_Arguments_Incorrect', () => {
        expect(() => {
            const app_controller = new AppController(['server']);
            app_controller.run();
        }).toThrow("Le nombre d'arguments est incorrect.");
    });
});
