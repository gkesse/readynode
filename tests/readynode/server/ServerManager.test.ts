import { ServerManager } from '@readynode/server/ServerController';
import ServerTemplate from '@readynode/server/ServerTemplate';
import { Tools } from '@readynode/tools/Tools';
import { IncomingMessage, ServerResponse } from 'http';

const DEF_TEST_DIR = Tools.joinPath(__dirname, 'TestServerManager');
const DEF_TEST_HOME_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/index.ejs.html');
const DEF_TEST_PAGE_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/page/index.ejs.html');
const DEF_TEST_ERROR_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/error/index.ejs.html');

describe('TestServerManager', () => {
    beforeEach(() => {
        Tools.createFile(DEF_TEST_HOME_TEMPLATE_FILE);
        Tools.createFile(DEF_TEST_PAGE_TEMPLATE_FILE);
        Tools.createFile(DEF_TEST_ERROR_TEMPLATE_FILE);
    });

    afterEach(() => {
        Tools.removeDir(DEF_TEST_DIR);
        jest.restoreAllMocks();
    });

    it('Test_Server_Manager_Ok_Execution', async () => {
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

        const server_manager = new ServerManager(req, res);
        await server_manager.run();

        expect(res.writeHead).toHaveBeenCalledWith(200, { 'Content-Type': 'text/html; charset=utf-8' });
        expect(res.end).toHaveBeenCalledWith(DEF_TEXT_READ);
    });

    it('Test_Erreur_Resource_Code_Introuvable', () => {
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

        const server_manager = new ServerManager(req, res);
        expect(async () => {
            await server_manager.run();
        }).rejects.toThrow('La facade du router est introuvable.');
    });

    it('Test_Erreur_Resource_Path_Introuvable', async () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const req = {
            method: 'GET',
            headers: { host: 'localhost' },
            url: '/readydev/PATH_RESOURCE_INTROUVABLE'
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

        const server_manager = new ServerManager(req, res);
        await server_manager.run();

        expect(res.writeHead).toHaveBeenCalledWith(200, { 'Content-Type': 'text/html; charset=utf-8' });
        expect(res.end).toHaveBeenCalledWith(DEF_TEXT_READ);
    });
});
