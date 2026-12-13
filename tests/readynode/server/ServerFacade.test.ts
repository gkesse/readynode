import ServerFacade from '@readynode/server/ServerFacade';
import { createServer } from 'http';

jest.mock('http');

describe('TestServerFacade', () => {
    it('Test_Ok_Numero_Port_Correct', () => {
        const listenMock = jest.fn();
        const closeMock = jest.fn();

        (createServer as jest.Mock).mockReturnValue({
            listen: listenMock,
            close: closeMock
        });

        ServerFacade.onRunServer(['8080']);

        expect(listenMock).toHaveBeenCalledWith(8080, expect.any(Function));
    });

    it('Test_Erreur_Nombre_Arguments_Incorrect', () => {
        expect(() => {
            ServerFacade.onRunServer([]);
        }).toThrow(`Le nombre d'arguments est incorrect.`);
    });

    it('Test_Erreur_Numero_Port_Invalide', () => {
        interface Param {
            m_port: string;
        }

        const params: Param[] = [{ m_port: '' }, { m_port: 'NUMERO_PORT' }, { m_port: 'PORT' }, { m_port: '99999' }];

        params.forEach((param) => {
            expect(() => {
                ServerFacade.onRunServer([param.m_port]);
            }).toThrow('Le numero de port est introuvable.');
        });
    });
});
