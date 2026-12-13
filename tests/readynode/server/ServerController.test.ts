import ServerController from '@readynode/server/ServerController';
import ServerTemplate from '@readynode/server/ServerTemplate';
import { Tools } from '@readynode/tools/Tools';
import { createServer, IncomingMessage, ServerResponse } from 'http';

jest.mock('http');

class ServerControllerMock extends ServerController {
    public async testOnCallback(p_req: IncomingMessage, p_res: ServerResponse): Promise<void> {
        await this.onCallback(p_req, p_res);
    }
}

const DEF_TEST_DIR = Tools.joinPath(__dirname, 'TestServerController');
const DEF_TEST_HOME_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/index.ejs.html');
const DEF_TEST_PAGE_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/page/index.ejs.html');
const DEF_TEST_ERROR_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/error/index.ejs.html');

describe('TestServerController', () => {
    beforeEach(() => {
        Tools.createFile(DEF_TEST_HOME_TEMPLATE_FILE);
        Tools.createFile(DEF_TEST_PAGE_TEMPLATE_FILE);
        Tools.createFile(DEF_TEST_ERROR_TEMPLATE_FILE);
    });

    afterEach(() => {
        Tools.removeDir(DEF_TEST_DIR);
        jest.restoreAllMocks();
    });

    it('Test_Ok_Server_Demarrage', () => {
        const listenMock = jest.fn();
        const closeMock = jest.fn();

        (createServer as jest.Mock).mockReturnValue({
            listen: listenMock,
            close: closeMock
        });

        const server_controller = new ServerController(['8080']);
        server_controller.start();

        expect(listenMock).toHaveBeenCalledWith(8080, expect.any(Function));
    });

    it('Test_Ok_Server_Arret', () => {
        const listenMock = jest.fn();
        const closeMock = jest.fn();

        (createServer as jest.Mock).mockReturnValue({
            listen: listenMock,
            close: closeMock
        });

        const controller = new ServerController(['8080']);
        controller.stop();

        expect(closeMock).toHaveBeenCalledWith(expect.any(Function));
    });

    it('Test_Server_Ok_Execution', async () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const req = {
            method: 'GET',
            headers: { host: 'localhost' },
            url: '/readydev/home'
        } as IncomingMessage;

        const res = {
            writeHead: jest.fn(),
            end: jest.fn()
        } as unknown as ServerResponse;

        const DEF_HOME_TEXT_WRITE = Tools.removeSpace(`
                    </p>Ceci est une page principale de test.</p>
                    <%- include(home.getPageTemplate()) %>
                    `);

        const DEF_PAGE_TEXT_WRITE = Tools.removeSpace(`
                    </p>Ceci est une page d'accueil de test.</p>
                    `);

        const DEF_TEXT_READ = Tools.removeSpace(`
                    </p>Ceci est une page principale de test.</p>
                    </p>Ceci est une page d'accueil de test.</p>
                    `);

        Tools.writeFile(DEF_TEST_HOME_TEMPLATE_FILE, DEF_HOME_TEXT_WRITE);
        Tools.writeFile(DEF_TEST_PAGE_TEMPLATE_FILE, DEF_PAGE_TEXT_WRITE);

        const server_controller = new ServerControllerMock(['8080']);
        await server_controller.testOnCallback(req, res);

        expect(res.writeHead).toHaveBeenCalledWith(200, { 'Content-Type': 'text/html; charset=utf-8' });
        expect(res.end).toHaveBeenCalledWith(DEF_TEXT_READ);
    });

    it('Test_Erreur_Resource_Code_Introuvable', async () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const req = {
            method: 'GET',
            headers: { host: 'localhost' },
            url: '/CODE_RESOURCE_INTROUVABLE/home'
        } as IncomingMessage;

        const res = {
            writeHead: jest.fn(),
            end: jest.fn()
        } as unknown as ServerResponse;

        const DEF_HOME_TEXT_WRITE = Tools.removeSpace(`
                    </p>Ceci est une page principale de test.</p>
                    <%- include(home.getPageTemplate()) %>
                    `);

        const DEF_ERROR_TEXT_WRITE = Tools.removeSpace(`
                    </p>Ceci est une page d'erreur de test.</p>
                    `);

        const DEF_TEXT_READ = Tools.removeSpace(`
                    </p>Ceci est une page principale de test.</p>
                    </p>Ceci est une page d'erreur de test.</p>
                    `);

        Tools.writeFile(DEF_TEST_HOME_TEMPLATE_FILE, DEF_HOME_TEXT_WRITE);
        Tools.writeFile(DEF_TEST_ERROR_TEMPLATE_FILE, DEF_ERROR_TEXT_WRITE);

        const server_controller = new ServerControllerMock(['8080']);
        await server_controller.testOnCallback(req, res);

        expect(res.writeHead).toHaveBeenCalledWith(404, { 'Content-Type': 'text/html; charset=utf-8' });
        expect(res.end).toHaveBeenCalledWith(DEF_TEXT_READ);
    });

    it('Test_Erreur_Page_Erreur_Introuvable', async () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const req = {
            method: 'GET',
            headers: { host: 'localhost' },
            url: '/CODE_RESOURCE_INTROUVABLE/home'
        } as IncomingMessage;

        const res = {
            writeHead: jest.fn(),
            end: jest.fn()
        } as unknown as ServerResponse;

        const DEF_HOME_TEXT_WRITE = Tools.removeSpace(`
                    </p>Ceci est une page principale de test.</p>
                    <%- include(home.getPageTemplate()) %>
                    `);

        const DEF_ERROR_TEXT_WRITE = Tools.removeSpace(`
                    </p>Ceci est une page d'erreur de test.</p>
                    `);

        const DEF_TEXT_READ = JSON.stringify({
            status: 'error',
            message: 'La ressource demandee est introuvable.'
        });

        Tools.writeFile(DEF_TEST_HOME_TEMPLATE_FILE, DEF_HOME_TEXT_WRITE);
        Tools.writeFile(DEF_TEST_ERROR_TEMPLATE_FILE, DEF_ERROR_TEXT_WRITE);
        Tools.removeFile(DEF_TEST_ERROR_TEMPLATE_FILE);

        const server_controller = new ServerControllerMock(['8080']);
        await server_controller.testOnCallback(req, res);

        expect(res.writeHead).toHaveBeenCalledWith(404, { 'Content-Type': 'application/json; charset=utf-8' });
        expect(res.end).toHaveBeenCalledWith(DEF_TEXT_READ);
    });

    it('Test_Erreur_Page_Home_Introuvable', async () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const req = {
            method: 'GET',
            headers: { host: 'localhost' },
            url: '/CODE_RESOURCE_INTROUVABLE/home'
        } as IncomingMessage;

        const res = {
            writeHead: jest.fn(),
            end: jest.fn()
        } as unknown as ServerResponse;

        const DEF_HOME_TEXT_WRITE = Tools.removeSpace(`
                    </p>Ceci est une page principale de test.</p>
                    <%- include(home.getPageTemplate()) %>
                    `);

        const DEF_ERROR_TEXT_WRITE = Tools.removeSpace(`
                    </p>Ceci est une page d'erreur de test.</p>
                    `);

        const DEF_TEXT_READ = JSON.stringify({
            status: 'error',
            message: 'La ressource demandee est introuvable.'
        });

        Tools.writeFile(DEF_TEST_HOME_TEMPLATE_FILE, DEF_HOME_TEXT_WRITE);
        Tools.writeFile(DEF_TEST_ERROR_TEMPLATE_FILE, DEF_ERROR_TEXT_WRITE);
        Tools.removeFile(DEF_TEST_HOME_TEMPLATE_FILE);

        const server_controller = new ServerControllerMock(['8080']);
        await server_controller.testOnCallback(req, res);

        expect(res.writeHead).toHaveBeenCalledWith(404, { 'Content-Type': 'application/json; charset=utf-8' });
        expect(res.end).toHaveBeenCalledWith(DEF_TEXT_READ);
    });

    it('Test_Erreur_Nombre_Arguments_Incorrect', () => {
        expect(() => {
            new ServerController([]);
        }).toThrow(`Le nombre d'arguments est incorrect.`);
    });

    it('Test_Erreur_Numero_Port_Invalide', () => {
        interface Param {
            m_port: string;
        }

        const params: Param[] = [{ m_port: '' }, { m_port: 'NUMERO_PORT' }, { m_port: 'PORT' }, { m_port: '99999' }];

        params.forEach((param) => {
            expect(() => {
                new ServerController([param.m_port]);
            }).toThrow('Le numero de port est introuvable.');
        });
    });
});
