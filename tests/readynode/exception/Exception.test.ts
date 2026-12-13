import { Exception } from '@readynode/exception/Exception';

describe('TestException', () => {
    it('Test_Exception_Lancement', () => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        const onExeception = () => {
            throw new Exception('Ceci est une exception de test.');
        };

        expect(() => {
            onExeception();
        }).toThrow('Ceci est une exception de test.');

        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('Ceci est une exception de test.'));
        logSpy.mockRestore();
    });
});
