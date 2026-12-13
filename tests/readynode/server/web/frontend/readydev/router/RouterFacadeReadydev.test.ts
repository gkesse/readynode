import ResourcePath from '@readynode/server/ResourcePath';
import ServerResponseData from '@readynode/server/ServerResponseData';
import ServerTemplate from '@readynode/server/ServerTemplate';
import RouterFacadeReadydev from '@readynode/server/web/frontend/readydev/router/RouterFacadeReadydev';
import { Tools } from '@readynode/tools/Tools';

const DEF_TEST_DIR = Tools.joinPath(__dirname, 'TestServerRouterFacadeReadydev');
const DEF_TEST_HOME_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/index.ejs.html');
const DEF_TEST_PAGE_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/page/index.ejs.html');
const DEF_TEST_ERROR_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/error/index.ejs.html');

describe('TestServerRouterFacadeReadydev', () => {
    beforeEach(() => {
        Tools.createFile(DEF_TEST_HOME_TEMPLATE_FILE);
        Tools.createFile(DEF_TEST_PAGE_TEMPLATE_FILE);
        Tools.createFile(DEF_TEST_ERROR_TEMPLATE_FILE);
    });

    afterEach(() => {
        Tools.removeDir(DEF_TEST_DIR);
        jest.restoreAllMocks();
    });

    it('Test_Ok_Page_Home_Trouve', async () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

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

        const resource_path = new ResourcePath('METHOD_RESOURCE', 'HOST_RESOURCE', 'readydev/home');
        const server_response_data = new ServerResponseData(resource_path);
        await RouterFacadeReadydev.onCallback(server_response_data);
        const response_data = server_response_data.getResponseData();

        expect(response_data.getContentType()).toBe('text/html; charset=utf-8');
        expect(response_data.getStatusCode()).toBe(200);
        expect(response_data.getResponseText()).toBe(DEF_TEXT_READ);
    });

    it('Test_Erreur_Resource_Code_Incorrect', async () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const DEF_HOME_TEXT_WRITE = Tools.removeSpace(`
            </p>Ceci est une page principale de test.</p>
            <%- include(home.getPageTemplate()) %>
            `);

        const DEF_PAGE_TEXT_WRITE = Tools.removeSpace(`
            </p>Ceci est une page d'accueil de test.</p>
            `);

        Tools.writeFile(DEF_TEST_HOME_TEMPLATE_FILE, DEF_HOME_TEXT_WRITE);
        Tools.writeFile(DEF_TEST_PAGE_TEMPLATE_FILE, DEF_PAGE_TEXT_WRITE);

        const resource_path = new ResourcePath('METHOD_RESOURCE', 'HOST_RESOURCE', 'CODE_RESOURCE_INCORRECT/home');
        const server_response_data = new ServerResponseData(resource_path);
        expect(async () => {
            await RouterFacadeReadydev.onCallback(server_response_data);
        }).rejects.toThrow('Le code de la ressource est incorrect.');
    });

    it('Test_Erreur_Resource_Path_Introuvable', async () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const DEF_HOME_TEXT_WRITE = Tools.removeSpace(`
            </p>Ceci est une page principale de test.</p>
            <%- include(home.getPageTemplate()) %>
            `);

        const DEF_ERREUR_TEXT_WRITE = Tools.removeSpace(`
            </p>Ceci est une page d'erreur de test.</p>
            `);

        const DEF_TEXT_READ = Tools.removeSpace(`
            </p>Ceci est une page principale de test.</p>
            </p>Ceci est une page d'erreur de test.</p>
            `);

        Tools.writeFile(DEF_TEST_HOME_TEMPLATE_FILE, DEF_HOME_TEXT_WRITE);
        Tools.writeFile(DEF_TEST_ERROR_TEMPLATE_FILE, DEF_ERREUR_TEXT_WRITE);

        const resource_path = new ResourcePath('METHOD_RESOURCE', 'HOST_RESOURCE', 'readydev/PATH_RESOURCE_INTROUVABLE');
        const server_response_data = new ServerResponseData(resource_path);
        await RouterFacadeReadydev.onCallback(server_response_data);
        const response_data = server_response_data.getResponseData();

        expect(response_data.getContentType()).toBe('text/html; charset=utf-8');
        expect(response_data.getStatusCode()).toBe(200);
        expect(response_data.getResponseText()).toBe(DEF_TEXT_READ);
    });
});
