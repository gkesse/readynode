import { Ref } from '@readynode/common/type/common';
import { Exception } from '@readynode/exception/Exception';

export class Page {
    private readonly m_link: string = '';
    private readonly m_template: string = '';

    constructor();
    constructor(p_link: string, p_template: string);

    constructor(p_link?: string, p_template?: string) {
        if (p_link === undefined) {
            return;
        }

        this.m_link = p_link ?? '';
        this.m_template = p_template ?? '';
    }

    public getLink(): string {
        return this.m_link;
    }

    public getTemplate(): string {
        return this.m_template;
    }
}

export class PageList extends Array<Page> {
    public addPage(p_link: string, p_template: string): void {
        const page = new Page(p_link, p_template);
        this.push(page);
    }

    public loadPageByLink(p_page: Ref<Page>, p_link: string): boolean {
        const page = this.find((p_obj) => p_obj.getLink() === p_link);
        if (page) {
            p_page.value = page;
            return true;
        }
        return false;
    }
}

export default class PageFactory {
    private readonly m_page_list: PageList = new PageList();
    private readonly m_page: Ref<Page> = { value: new Page() };

    constructor();
    constructor(p_link: string);

    constructor(p_link?: string) {
        if (p_link === undefined) {
            return;
        }
        this.initPageList();
        if (!this.loadPage(this.m_page, p_link)) {
            throw new Exception(`La page est introuvable.|link=${p_link}`, false);
        }
    }

    private addPage(p_link: string, p_template: string): void {
        this.m_page_list.addPage(p_link, p_template);
    }

    private initPageList() {
        // [home]
        this.addPage('/home', '/home/home-page.ejs.html');

        // [cv]
        this.addPage('/home/cv', '');
        this.addPage('/home/cv/curriculum-viate', '');
        this.addPage('/home/cv/dossier-competences', '');

        // [presentation]
        this.addPage('/home/presentation', '');

        // [tutoriels]
        this.addPage('/home/tutoriels', '');

        // [admin]
        this.addPage('/home/admin', '');

        // [connexion]
        this.addPage('/home/connexion', '');
    }

    private loadPage(p_page: Ref<Page>, p_link: string): boolean {
        return this.m_page_list.loadPageByLink(p_page, p_link);
    }

    public getPage(): Page {
        return this.m_page.value;
    }

    public getPageList(): PageList {
        return this.m_page_list;
    }
}
