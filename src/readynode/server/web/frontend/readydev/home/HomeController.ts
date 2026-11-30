import { Ref } from '@readynode/common/type/common';
import { Exception } from '@readynode/exception/Exception';
import ServerResponseData from '@readynode/server/ServerResponseData';
import { Tools } from '@readynode/tools/Tools';
import MenuFactory, { Menu, MenuList } from '../menu/Menu';

export default class HomeController {
    private readonly m_res: ServerResponseData;
    private readonly m_menu_factory: MenuFactory = new MenuFactory();
    private readonly m_menu: Menu = new Menu();
    private readonly m_menu_list: MenuList = new MenuList();
    private readonly m_is_found_menu: boolean = false;

    constructor(p_res: ServerResponseData) {
        this.m_res = p_res;
        this.m_menu_list = this.m_menu_factory.getMenuList();

        try {
            this.m_menu_factory = new MenuFactory(p_res.getResourcePath().getPathNormalize());
            this.m_menu = this.m_menu_factory.getMenu();
            this.m_is_found_menu = true;
        } catch {
            const menu: Ref<Menu> = { value: new Menu() };
            if (!this.m_menu_list.loadMenuByLink(menu, '/home')) {
                throw new Exception(`Le lien est introuvable.|link=${p_res.getResourcePath().getPathNormalize()}`);
            }
            this.m_menu = menu.value;
        }
    }

    // [site]
    public getSiteName(): string {
        return 'ReadyDEV';
    }

    public getSiteStartYear(): string {
        return '2017';
    }

    public getSiteVision(): string {
        const output_text = Tools.removeSpace(`
        Plateforme de Développement Continu<br/>
        Produit par <b>Gérard KESSE</b><br/>
        Polytech'Montpellier<br/>
        `);
        return output_text;
    }

    // [page]
    public getPageTitle(p_title: string = ''): string {
        if (p_title !== '') {
            p_title = ` | ${p_title}`;
        }
        return `${this.getSiteName()}${p_title}`;
    }

    public getPageLanguage(): string {
        return 'fr_FR';
    }

    public getPageEncoding(): string {
        return 'UTF-8';
    }

    public getPageLogoMimeType(): string {
        return 'image/png';
    }

    public getPageLogo(): string {
        return '/public/readydev/data/img/logo.png';
    }

    public getPageDescription(): string {
        const output_text = Tools.removeSpace(`
            Avec ReadyDEV, apprenez en pratiquant grâce à des cours
            et tutoriels adaptés aux sciences de l'Ingénieur.
            ReadyDEV est une Plateforme de Développement en Continu.
            Produit par Gérard KESSE.
        `);
        return output_text;
    }

    public getPageUrl(): string {
        const protocol = 'http';
        const host = this.m_res.getResourcePath().getHost();
        const url = this.m_res.getResourcePath().getUrlNormalize();
        return `${protocol}://${host}${url}`;
    }

    public getPageId(): string {
        return '';
    }

    public getHomePage(): string {
        return '/readydev/home';
    }

    public getMenu(): Menu {
        return this.m_menu;
    }

    public getMenuList(): MenuList {
        return this.m_menu_list;
    }

    public isFoundMenu(): boolean {
        return this.m_is_found_menu;
    }

    // [view]
    public getViewCount(): number {
        return 100;
    }

    // [resource]
    public getResourceRoot(): string {
        const resource = 'https://raw.githubusercontent.com/gkesse/readynode/refs/heads/main';
        const root = 'src/readynode/server/web/root';
        return `${resource}/${root}`;
    }

    // [open-graph]
    public getOpenGraphType(): string {
        return 'website';
    }

    public getOpenGraphImage(): string {
        return `${this.getResourceRoot()}/public/readydev/data/img/banner.png`;
    }

    public getOpenGraphImageMimeType(): string {
        return 'image/png';
    }

    public getOpenGraphImageWidth(): number {
        return 440;
    }

    public getOpenGraphImageHeight(): number {
        return 440;
    }
    public getOpenGraphLocale(): string {
        return 'fr_FR';
    }

    // [tools]
    public getCurrentYear(): number {
        return new Date().getFullYear();
    }
}
