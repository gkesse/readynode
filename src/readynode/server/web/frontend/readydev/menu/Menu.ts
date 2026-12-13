import { Ref } from '@readynode/common/type/common';
import { Exception } from '@readynode/exception/Exception';

export class Menu {
    private readonly m_parent: number = -1;
    private readonly m_index: number = -1;
    private readonly m_name: string = '';
    private readonly m_label: string = '';
    private readonly m_title: string = '';
    private readonly m_link: string = '';
    private readonly m_page: string = '';
    private readonly m_is_active: boolean = false;
    private readonly m_code: string = 'readydev';

    constructor();
    constructor(p_parent: number, p_index: number, p_name: string, p_label: string, p_title: string, p_link: string, p_page: string, p_is_active: boolean);

    constructor(p_parent?: number, p_index?: number, p_name?: string, p_label?: string, p_title?: string, p_link?: string, p_page?: string, p_is_active?: boolean) {
        if (p_parent === undefined) {
            return;
        }

        this.m_parent = p_parent ?? -1;
        this.m_index = p_index ?? -1;
        this.m_name = p_name ?? '';
        this.m_label = p_label ?? '';
        this.m_title = p_title ?? '';
        this.m_link = p_link ?? '';
        this.m_page = p_page ?? '';
        this.m_is_active = p_is_active ?? false;
    }

    public getParent(): number {
        return this.m_parent;
    }

    public getIndex(): number {
        return this.m_index;
    }

    public getName(): string {
        return this.m_name;
    }

    public getLabel(): string {
        return this.m_label;
    }

    public getTitle(): string {
        return this.m_title;
    }

    public getLink(): string {
        return this.m_link;
    }

    public getPage(): string {
        return this.m_page;
    }

    public getLinkNormalize() {
        if (this.getLink() === '') return '';
        return this.getLink().startsWith('/') ? this.getLink() : `/${this.getLink()}`;
    }

    public getLinkCode(): string {
        return `/${this.m_code}${this.getLinkNormalize()}`;
    }

    public isActive(): boolean {
        return this.m_is_active;
    }

    public isEqual(p_menu: Menu): boolean {
        let is_equal = true;
        is_equal = is_equal && this.m_parent === p_menu.m_parent;
        is_equal = is_equal && this.m_index === p_menu.m_index;
        is_equal = is_equal && this.m_name === p_menu.m_name;
        is_equal = is_equal && this.m_label === p_menu.m_label;
        is_equal = is_equal && this.m_title === p_menu.m_title;
        is_equal = is_equal && this.m_link === p_menu.m_link;
        is_equal = is_equal && this.m_page === p_menu.m_page;
        is_equal = is_equal && this.m_is_active === p_menu.m_is_active;
        return is_equal;
    }

    public isEqualByParams(p_menu: Menu): boolean {
        let is_equal = true;
        is_equal = is_equal && this.m_name === p_menu.m_name;
        is_equal = is_equal && this.m_label === p_menu.m_label;
        is_equal = is_equal && this.m_title === p_menu.m_title;
        is_equal = is_equal && this.m_link === p_menu.m_link;
        is_equal = is_equal && this.m_page === p_menu.m_page;
        is_equal = is_equal && this.m_is_active === p_menu.m_is_active;
        return is_equal;
    }
}

export class MenuList extends Array<Menu> {
    public isEmpty(): boolean {
        return this.length === 0;
    }

    private addMenuByParams(p_parent: number, p_name: string, p_label: string, p_title: string, p_link: string, p_page: string, p_is_active: boolean): Menu {
        const menu = new Menu(p_parent, this.length + 1, p_name, p_label, p_title, p_link, p_page, p_is_active);
        this.push(menu);
        return menu;
    }

    public addMenuByRoot(p_name: string, p_label: string, p_title: string, p_link: string, p_page: string, p_is_active: boolean): Menu {
        return this.addMenuByParams(0, p_name, p_label, p_title, p_link, p_page, p_is_active);
    }

    public addMenuByParent(p_parent: Menu, p_name: string, p_label: string, p_title: string, p_link: string, p_page: string, p_is_active: boolean): Menu {
        return this.addMenuByParams(p_parent.getIndex(), p_name, p_label, p_title, p_link, p_page, p_is_active);
    }

    public getChildren(p_parent: number): MenuList {
        const menu_list = new MenuList();
        menu_list.push(...this.filter((p_obj) => p_obj.getParent() === p_parent));
        return menu_list;
    }

    public loadMenuByLink(p_menu: Ref<Menu>, p_link: string): boolean {
        const menu = this.find((p_obj) => p_obj.getLink() === p_link);
        if (menu) {
            p_menu.value = menu;
            return true;
        }
        return false;
    }

    public loadMenuByParams(p_menu: Ref<Menu>, p_params: Menu): boolean {
        const menu = this.find((p_obj) => p_obj.isEqualByParams(p_params));
        if (menu) {
            p_menu.value = menu;
            return true;
        }
        return false;
    }

    public isEqual(p_menu_list: MenuList): boolean {
        if (this.length !== p_menu_list.length) return false;
        for (const menu_interne of this) {
            const menu_externe: Ref<Menu> = { value: new Menu() };
            if (!p_menu_list.loadMenuByParams(menu_externe, menu_interne)) return false;

            const menu_interne_children = this.getChildren(menu_interne.getIndex());
            const menu_externe_children = p_menu_list.getChildren(menu_externe.value.getIndex());

            if (menu_interne_children.length !== menu_externe_children.length) return false;
            if (menu_interne_children.isEmpty()) continue;

            return menu_interne_children.isEqual(menu_externe_children);
        }
        return true;
    }
}

export default class MenuFactory {
    private readonly m_menu: Ref<Menu> = { value: new Menu() };
    private static readonly m_menu_list: MenuList = MenuFactory.createMenuListRef();

    constructor();
    constructor(p_link: string);

    constructor(p_link?: string) {
        if (p_link === undefined) {
            return;
        }
        if (!this.loadMenu(this.m_menu, p_link)) {
            throw new Exception(`Le menu est introuvable.|link=${p_link}`, false);
        }
    }

    private static createMenuListRef(): MenuList {
        const menu_list = new MenuList();

        const onAddMenuByRoot = (p_name: string, p_label: string, p_title: string, p_link: string, p_page: string, p_is_active: boolean): Menu => {
            return menu_list.addMenuByRoot(p_name, p_label, p_title, p_link, p_page, p_is_active);
        };

        const onAddMenuByParent = (p_parent: Menu, p_name: string, p_label: string, p_title: string, p_link: string, p_page: string, p_is_active: boolean): Menu => {
            return menu_list.addMenuByParent(p_parent, p_name, p_label, p_title, p_link, p_page, p_is_active);
        };

        // [home]
        onAddMenuByRoot('home', 'Accueil', 'Accueil', '/home', 'page', false);

        // [cv]
        const cv = onAddMenuByRoot('cv', 'CV', 'CV', '/home/cv', '', true);
        onAddMenuByParent(cv, 'cv', 'Curriculum vitae', 'Curriculum vitae', '/home/cv/curriculum-viate', '', true);
        onAddMenuByParent(cv, 'cv', 'Dossier Compétences', 'Dossier Compétences', '/home/cv/dossier-competences', '', true);

        // [presentation]
        onAddMenuByRoot('presentation', 'Présentation', 'Présentation', '/home/presentation', '', true);

        // [tutoriels]
        onAddMenuByRoot('tutoriels', 'Tutoriels', 'Tutoriels', '/home/tutoriels', '', true);

        // [admin]
        onAddMenuByRoot('admin', 'Admin', 'Admin', '/home/admin', '', true);

        // [connexion]
        onAddMenuByRoot('connexion', 'Connexion', 'Connexion', '/home/connexion', '', true);

        return menu_list;
    }

    private loadMenu(p_menu: Ref<Menu>, p_link: string): boolean {
        return MenuFactory.m_menu_list.loadMenuByLink(p_menu, p_link);
    }

    public getMenu(): Menu {
        return this.m_menu.value;
    }

    public static getMenuList(): MenuList {
        return this.m_menu_list;
    }

    public static getDefaultMenu(): Menu {
        return MenuFactory.m_menu_list[0];
    }
}
