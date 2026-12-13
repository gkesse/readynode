import { Ref } from '@readynode/common/type/common';
import { Exception } from '@readynode/exception/Exception';
import Logger from '@readynode/logger/Logger';
import ServerResponseData from '@readynode/server/ServerResponseData';
import ServerTemplate from '@readynode/server/ServerTemplate';
import { Tools } from '@readynode/tools/Tools';
import MenuFactory, { Menu, MenuList } from '../menu/Menu';

export default class HomeController {
    private readonly m_res: ServerResponseData;
    private readonly m_menu: Menu = new Menu();
    private readonly m_menu_list: MenuList = MenuFactory.getMenuList();
    private readonly m_is_found_menu: boolean = false;
    private readonly m_page_template: Ref<string> = { value: '' };

    constructor(p_res: ServerResponseData) {
        this.m_res = p_res;

        if (p_res.getResourcePath().getCode() !== 'readydev') {
            throw new Exception(`Le code de la ressource est incorrect.|code=${p_res.getResourcePath().getCode()}`, false);
        }

        try {
            const menu_factory = new MenuFactory(p_res.getResourcePath().getPathNormalize());
            this.m_menu = menu_factory.getMenu();
            if (!this.loadPageTemplate(this.m_page_template, this.getPageTemplateId())) {
                throw new Exception(`Le template de la page est introuvable.|page=${this.getPageTemplateId()}`, false);
            }
            this.m_is_found_menu = true;
        } catch {
            this.m_menu = MenuFactory.getDefaultMenu();
            if (!this.loadPageTemplate(this.m_page_template, this.getPageTemplateError())) {
                throw new Exception(`Le template de la page d'erreur est introuvable.|page=${this.getPageTemplateError()}`, false);
            }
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
    private getPageTemplateId(): string {
        let page_template = this.getPageId();

        if (this.getMenu().getPage() !== '') {
            page_template = [this.getPageId(), this.getMenu().getPage()].join('/');
        }

        return page_template;
    }

    protected getPageTemplateError(): string {
        return '/home/error/index.ejs.html';
    }

    private loadPageTemplate(p_page_template: Ref<string>, p_path_template: string): boolean {
        const filename = Tools.joinPath(this.m_res.getResourcePath().getTemplateDir(), p_path_template);

        if (Tools.existsDir(filename)) {
            for (const index_file of ServerTemplate.getIndexFileList()) {
                const index_filename = Tools.joinPath(filename, index_file);

                if (Tools.existsFile(index_filename)) {
                    p_page_template.value = [p_path_template, index_file].join('/');
                    return true;
                }
            }
        }

        if (!Tools.existsFile(filename)) {
            Logger.logError(`Le chemin du template de la page est introuvable.|page_template=${p_path_template}`);
            return false;
        }

        p_page_template.value = p_path_template;

        return true;
    }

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
        return this.m_res.getResourcePath().getPathNormalize();
    }

    public getPageTemplate(): string {
        return this.m_page_template.value;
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

    // [social-network]
    public getFacebookShareUrl(): string {
        let share_url = 'http://www.facebook.com/sharer.php';
        share_url = `${share_url}?u=${this.getPageUrl()}`;
        return share_url;
    }

    public getLinkedInShareUrl(): string {
        let share_url = 'https://www.linkedin.com/shareArticle';
        share_url = `${share_url}?mini=true&url=${this.getPageUrl()}&title=${this.getPageTitle()}&summary=${this.getPageDescription()}`;
        return share_url;
    }

    // [tools]
    public getCurrentYear(): number {
        return new Date().getFullYear();
    }
}
