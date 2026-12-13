import { METHOD_TYPE, MethodFactory } from '@readynode/server/ServerModule';

describe('TestServerMethodFactory', () => {
    it('Test_Method_Factory_Par_Defaut', () => {
        const method_factory = new MethodFactory();
        expect(method_factory.getMethod().getType()).toBe(METHOD_TYPE.INCONNU);
        expect(method_factory.getMethod().getName()).toBe('inconnu');
        expect(method_factory.getMethod().onCallback()([])).toBeUndefined();
    });

    it('Test_Erreur_Method_Introuvable', () => {
        expect(() => {
            new MethodFactory('inconnu');
        }).toThrow('La methode est introuvable.');
    });

    it('Test_Method_Run_Server', () => {
        const method_factory = new MethodFactory('run_server');
        expect(method_factory.getMethod().getType()).toBe(METHOD_TYPE.RUN_SERVER);
        expect(method_factory.getMethod().getName()).toBe('run_server');
    });
});
