import ResourcePath from '@readynode/server/ResourcePath';
import ServerResponseData from '@readynode/server/ServerResponseData';
import ServerTemplate from '@readynode/server/ServerTemplate';
import HomeController from '@readynode/server/web/frontend/readydev/home/HomeController';
import MenuFactory from '@readynode/server/web/frontend/readydev/menu/Menu';
import { Tools } from '@readynode/tools/Tools';

const DEF_TEST_DIR = Tools.joinPath(__dirname, 'TestServerReadydevHomeController');
const DEF_TEST_PAGE_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/page/index.ejs.html');
const DEF_TEST_ERROR_TEMPLATE_FILE = Tools.joinPath(DEF_TEST_DIR, '/readydev/home/error/index.ejs.html');

describe('TestServerReadydevHomeController', () => {
    beforeEach(() => {
        Tools.createFile(DEF_TEST_PAGE_TEMPLATE_FILE);
        Tools.createFile(DEF_TEST_ERROR_TEMPLATE_FILE);
    });

    afterEach(() => {
        Tools.removeDir(DEF_TEST_DIR);
        jest.restoreAllMocks();
    });

    it('Test_Page_Title', () => {
        interface Result {
            m_page_title: string;
        }

        interface Param {
            m_title: string;
            m_result: Result;
        }

        const params: Param[] = [
            {
                m_title: '',
                m_result: { m_page_title: 'ReadyDEV' }
            },
            {
                m_title: 'PAGE_TITLE',
                m_result: { m_page_title: 'ReadyDEV | PAGE_TITLE' }
            }
        ];

        const resource_path = new ResourcePath('METHOD_RESOURCE', 'HOST_RESOURCE', 'readydev/PATH_RESOURCE');
        const server_response_data = new ServerResponseData(resource_path);

        for (const param of params) {
            const home_controller = new HomeController(server_response_data);
            expect(home_controller.getPageTitle(param.m_title)).toBe(param.m_result.m_page_title);
        }
    });

    it('Test_Page_Url', () => {
        interface Result {
            m_page_url: string;
        }

        interface Param {
            m_method: string;
            m_host: string;
            m_url: string;
            m_result: Result;
        }

        const params: Param[] = [
            {
                m_method: 'METHOD_RESOURCE',
                m_host: 'HOST_RESOURCE',
                m_url: 'readydev',
                m_result: { m_page_url: 'http://HOST_RESOURCE/readydev' }
            },
            {
                m_method: 'METHOD_RESOURCE',
                m_host: 'HOST_RESOURCE',
                m_url: 'readydev/',
                m_result: { m_page_url: 'http://HOST_RESOURCE/readydev/' }
            },
            {
                m_method: 'METHOD_RESOURCE',
                m_host: 'HOST_RESOURCE',
                m_url: '/readydev',
                m_result: { m_page_url: 'http://HOST_RESOURCE/readydev' }
            },
            {
                m_method: 'METHOD_RESOURCE',
                m_host: 'HOST_RESOURCE',
                m_url: '/readydev/',
                m_result: { m_page_url: 'http://HOST_RESOURCE/readydev/' }
            },
            {
                m_method: 'METHOD_RESOURCE',
                m_host: 'HOST_RESOURCE',
                m_url: 'readydev/PATH_RESOURCE',
                m_result: { m_page_url: 'http://HOST_RESOURCE/readydev/PATH_RESOURCE' }
            },
            {
                m_method: 'METHOD_RESOURCE',
                m_host: 'HOST_RESOURCE',
                m_url: 'readydev/PATH_RESOURCE/',
                m_result: { m_page_url: 'http://HOST_RESOURCE/readydev/PATH_RESOURCE/' }
            },
            {
                m_method: 'METHOD_RESOURCE',
                m_host: 'HOST_RESOURCE',
                m_url: '/readydev/PATH_RESOURCE',
                m_result: { m_page_url: 'http://HOST_RESOURCE/readydev/PATH_RESOURCE' }
            },
            {
                m_method: 'METHOD_RESOURCE',
                m_host: 'HOST_RESOURCE',
                m_url: '/readydev/PATH_RESOURCE/',
                m_result: { m_page_url: 'http://HOST_RESOURCE/readydev/PATH_RESOURCE/' }
            }
        ];

        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        for (const param of params) {
            const resource_path = new ResourcePath(param.m_method, param.m_host, param.m_url);
            const server_response_data = new ServerResponseData(resource_path);

            const home_controller = new HomeController(server_response_data);
            expect(home_controller.getPageUrl()).toBe(param.m_result.m_page_url);
        }
    });

    it('Test_Home_Controller_Creation', () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const resource_path = new ResourcePath('METHOD_RESOURCE', 'HOST_RESOURCE', 'readydev/home');
        const server_response_data = new ServerResponseData(resource_path);
        const home_controller = new HomeController(server_response_data);

        // [site]
        expect(home_controller.getSiteName()).toBe('ReadyDEV');
        expect(home_controller.getSiteStartYear()).toBe('2017');
        expect(home_controller.getSiteVision()).toBe(
            Tools.removeSpace(`
                Plateforme de Développement Continu<br/>
                Produit par <b>Gérard KESSE</b><br/>
                Polytech'Montpellier<br/>
            `)
        );

        // [page]
        expect(home_controller.getPageTitle('PAGE_TTLE')).toBe('ReadyDEV | PAGE_TTLE');
        expect(home_controller.getPageLanguage()).toBe('fr_FR');
        expect(home_controller.getPageEncoding()).toBe('UTF-8');
        expect(home_controller.getPageLogoMimeType()).toBe('image/png');
        expect(home_controller.getPageLogo()).toBe('/public/readydev/data/img/logo.png');
        expect(home_controller.getPageDescription()).toBe(
            Tools.removeSpace(`
                Avec ReadyDEV, apprenez en pratiquant grâce à des cours
                et tutoriels adaptés aux sciences de l'Ingénieur.
                ReadyDEV est une Plateforme de Développement en Continu.
                Produit par Gérard KESSE.
            `)
        );
        expect(home_controller.getPageUrl()).toBe('http://HOST_RESOURCE/readydev/home');
        expect(home_controller.getPageId()).toBe('/home');
        expect(home_controller.getPageTemplate()).toBe('/home/page/index.ejs.html');
        expect(home_controller.getHomePage()).toBe('/readydev/home');

        expect(home_controller.getMenu().getName()).toBe('home');
        expect(home_controller.getMenu().getLabel()).toBe('Accueil');
        expect(home_controller.getMenu().getTitle()).toBe('Accueil');
        expect(home_controller.getMenu().getLink()).toBe('/home');

        expect(home_controller.getMenuList().length >= 3).toBe(true);
        expect(home_controller.isFoundMenu()).toBe(true);

        // [view]
        expect(home_controller.getViewCount()).toBe(100);

        // [resource]
        expect(home_controller.getResourceRoot()).toBe('https://raw.githubusercontent.com/gkesse/readynode/refs/heads/main/src/readynode/server/web/root');

        // [open-graph]
        expect(home_controller.getOpenGraphType()).toBe('website');
        expect(home_controller.getOpenGraphImage()).toBe(`${home_controller.getResourceRoot()}/public/readydev/data/img/banner.png`);
        expect(home_controller.getOpenGraphImageMimeType()).toBe('image/png');
        expect(home_controller.getOpenGraphImageWidth()).toBe(440);
        expect(home_controller.getOpenGraphImageHeight()).toBe(440);
        expect(home_controller.getOpenGraphLocale()).toBe('fr_FR');

        // [tools]
        expect(home_controller.getCurrentYear()).toBe(new Date().getFullYear());
    });

    it('Test_Home_Controller_Erreur_Code_Incorrect', () => {
        const resource_path = new ResourcePath('METHOD_RESOURCE', 'HOST_RESOURCE', 'CODE_RESOURCE_INCORRECT/home');
        const server_response_data = new ServerResponseData(resource_path);

        expect(() => {
            new HomeController(server_response_data);
        }).toThrow('Le code de la ressource est incorrect.');
    });

    it('Test_Home_Controller_Erreur_Page_Template_Introuvable', () => {
        jest.spyOn(ServerTemplate, 'getTemplateRoot').mockReturnValue(DEF_TEST_DIR);

        const resource_path = new ResourcePath('METHOD_RESOURCE', 'HOST_RESOURCE', 'readydev/home/cv');
        const server_response_data = new ServerResponseData(resource_path);
        const home_controller = new HomeController(server_response_data);

        // [site]
        expect(home_controller.getSiteName()).toBe('ReadyDEV');
        expect(home_controller.getSiteStartYear()).toBe('2017');
        expect(home_controller.getSiteVision()).toBe(
            Tools.removeSpace(`
                Plateforme de Développement Continu<br/>
                Produit par <b>Gérard KESSE</b><br/>
                Polytech'Montpellier<br/>
            `)
        );

        // [page]
        expect(home_controller.getPageTitle('PAGE_TTLE')).toBe('ReadyDEV | PAGE_TTLE');
        expect(home_controller.getPageLanguage()).toBe('fr_FR');
        expect(home_controller.getPageEncoding()).toBe('UTF-8');
        expect(home_controller.getPageLogoMimeType()).toBe('image/png');
        expect(home_controller.getPageLogo()).toBe('/public/readydev/data/img/logo.png');
        expect(home_controller.getPageDescription()).toBe(
            Tools.removeSpace(`
                Avec ReadyDEV, apprenez en pratiquant grâce à des cours
                et tutoriels adaptés aux sciences de l'Ingénieur.
                ReadyDEV est une Plateforme de Développement en Continu.
                Produit par Gérard KESSE.
            `)
        );
        expect(home_controller.getPageUrl()).toBe('http://HOST_RESOURCE/readydev/home/cv');
        expect(home_controller.getPageId()).toBe('/home/cv');
        expect(home_controller.getPageTemplate()).toBe('/home/error/index.ejs.html');
        expect(home_controller.getHomePage()).toBe('/readydev/home');

        expect(home_controller.getMenu().getName()).toBe('home');
        expect(home_controller.getMenu().getLabel()).toBe('Accueil');
        expect(home_controller.getMenu().getTitle()).toBe('Accueil');
        expect(home_controller.getMenu().getLink()).toBe('/home');

        expect(home_controller.getMenuList()[0].isEqual(MenuFactory.getDefaultMenu())).toBe(true);
        expect(home_controller.isFoundMenu()).toBe(false);

        // [view]
        expect(home_controller.getViewCount()).toBe(100);

        // [resource]
        expect(home_controller.getResourceRoot()).toBe('https://raw.githubusercontent.com/gkesse/readynode/refs/heads/main/src/readynode/server/web/root');

        // [open-graph]
        expect(home_controller.getOpenGraphType()).toBe('website');
        expect(home_controller.getOpenGraphImage()).toBe(`${home_controller.getResourceRoot()}/public/readydev/data/img/banner.png`);
        expect(home_controller.getOpenGraphImageMimeType()).toBe('image/png');
        expect(home_controller.getOpenGraphImageWidth()).toBe(440);
        expect(home_controller.getOpenGraphImageHeight()).toBe(440);
        expect(home_controller.getOpenGraphLocale()).toBe('fr_FR');

        // [tools]
        expect(home_controller.getCurrentYear()).toBe(new Date().getFullYear());
    });
});
