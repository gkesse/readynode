import { Ref } from '@readynode/common/type/common';
import { Menu, MenuList } from '@readynode/server/web/frontend/readydev/menu/Menu';

describe('TestServerReadydevMenuList', () => {
    it('Test_Menu_List_Par_Defaut', () => {
        const menu_list = new MenuList();
        expect(menu_list.length).toBe(0);
    });

    it('Test_Menu_List_Vide', () => {
        const menu_list = new MenuList();
        expect(menu_list.isEmpty()).toBe(true);
    });

    it('Test_Menu_List_Non_Vide', () => {
        const menu_list = new MenuList();
        menu_list.addMenuByRoot('NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        expect(menu_list.isEmpty()).toBe(false);
    });

    it('Test_Menu_Ajout_Par_Root', () => {
        const menu_list = new MenuList();

        const root_write = menu_list.addMenuByRoot('NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);

        expect(menu_list.length).toBe(1);

        const root_read = menu_list[0];

        expect(root_read.isEqual(root_write)).toBe(true);
    });

    it('Test_Menu_Ajout_Par_Parent', () => {
        const menu_list = new MenuList();

        const root_write = menu_list.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_MENU', true);
        const menu_write = menu_list.addMenuByParent(root_write, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);

        expect(menu_list.length).toBe(2);

        const root_read = menu_list[0];
        const menu_read = menu_list[1];

        expect(root_read.isEqual(root_write)).toBe(true);
        expect(menu_read.isEqual(menu_write)).toBe(true);
    });

    it('Test_Menu_Ajout_Par_Params', () => {
        const menu_list = new MenuList();
        const onAddMenuByParams = jest.spyOn(
            MenuList.prototype as unknown as {
                addMenuByParams: (...args: unknown[]) => void;
            },
            'addMenuByParams'
        );

        const root = menu_list.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_MENU', true);

        expect(onAddMenuByParams).toHaveBeenCalledTimes(1);
        expect(onAddMenuByParams).toHaveBeenCalledWith(0, 'NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_MENU', true);

        menu_list.addMenuByParent(root, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);

        expect(onAddMenuByParams).toHaveBeenCalledTimes(2);
        expect(onAddMenuByParams).toHaveBeenCalledWith(1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
    });

    it('Test_Menu_List_Egalite', () => {
        const onTestChildrenSameOrder = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(true);
        };

        const onTestChildrenDiffOrder = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(true);
        };

        onTestChildrenSameOrder();
        onTestChildrenDiffOrder();
    });

    it('Test_Menu_List_Difference', () => {
        const onTestDiffSize = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            expect(menu_list_1.length).toBe(2);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(false);
        };

        const onTestDiffName = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_DIFF-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(false);
        };

        const onTestDiffLabel = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-2', 'LABEL_DIFF-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(false);
        };

        const onTestDiffTitle = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_DIFF-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(false);
        };

        const onTestDiffLink = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_DIFF-2', 'PAGE_MENU-2', true);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(false);
        };

        const onTestDiffActive = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', false);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(false);
        };

        const onTestDiffRoot = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_2.addMenuByRoot('NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_2, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(false);
        };

        const onTestDiffChildren = () => {
            const menu_list_1 = new MenuList();
            const root_1 = menu_list_1.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_1.addMenuByParent(root_1, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            const menu_list_2 = new MenuList();
            const root_2 = menu_list_2.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
            const root_3 = menu_list_2.addMenuByParent(root_2, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
            menu_list_2.addMenuByParent(root_3, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

            expect(menu_list_1.length).toBe(3);
            expect(menu_list_2.length).toBe(3);

            expect(menu_list_1.isEqual(menu_list_2)).toBe(false);
        };

        onTestDiffSize();
        onTestDiffName();
        onTestDiffLabel();
        onTestDiffTitle();
        onTestDiffLink();
        onTestDiffActive();
        onTestDiffRoot();
        onTestDiffChildren();
    });

    it('Test_Menu_Enfants', () => {
        const menu_list = new MenuList();
        const root = menu_list.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
        menu_list.addMenuByParent(root, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
        menu_list.addMenuByParent(root, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

        const sub_root_menu_list = new MenuList();
        sub_root_menu_list.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);

        const sub_menu_list = new MenuList();
        sub_menu_list.addMenuByRoot('NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
        sub_menu_list.addMenuByRoot('NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

        expect(menu_list.length).toBe(3);
        expect(sub_root_menu_list.length).toBe(1);
        expect(sub_menu_list.length).toBe(2);

        const sub_root_menu_children = menu_list.getChildren(0);
        const sub_menu_children = menu_list.getChildren(1);

        expect(sub_root_menu_children.length).toBe(1);
        expect(sub_menu_children.length).toBe(2);

        expect(sub_root_menu_children.isEqual(sub_root_menu_list)).toBe(true);
        expect(sub_menu_children.isEqual(sub_menu_list)).toBe(true);
    });

    it('Test_Menu_Chargement_Par_Lien', () => {
        const menu_list = new MenuList();
        const root = menu_list.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
        const menu_1 = menu_list.addMenuByParent(root, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
        const menu_2 = menu_list.addMenuByParent(root, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

        const onTestFoundRoot = () => {
            const menu: Ref<Menu> = { value: new Menu() };
            expect(menu_list.loadMenuByLink(menu, 'LINK_ROOT')).toBe(true);
            expect(menu.value.isEqual(root)).toBe(true);
        };

        const onTestFoundMenu1 = () => {
            const menu: Ref<Menu> = { value: new Menu() };
            expect(menu_list.loadMenuByLink(menu, 'LINK_MENU-1')).toBe(true);
            expect(menu.value.isEqual(menu_1)).toBe(true);
        };

        const onTestFoundMenu2 = () => {
            const menu: Ref<Menu> = { value: new Menu() };
            expect(menu_list.loadMenuByLink(menu, 'LINK_MENU-2')).toBe(true);
            expect(menu.value.isEqual(menu_2)).toBe(true);
        };

        const onTestNotFound = () => {
            const menu: Ref<Menu> = { value: new Menu() };
            expect(menu_list.loadMenuByLink(menu, 'LINK_NOT_FOUND')).toBe(false);
            expect(menu.value.isEqual(new Menu())).toBe(true);
        };

        onTestFoundRoot();
        onTestFoundMenu1();
        onTestFoundMenu2();
        onTestNotFound();
    });

    it('Test_Menu_Chargement_Par_Params', () => {
        const menu_list = new MenuList();
        const root = menu_list.addMenuByRoot('NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true);
        const menu_1 = menu_list.addMenuByParent(root, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true);
        const menu_2 = menu_list.addMenuByParent(root, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true);

        const onTestFoundRoot = () => {
            const menu: Ref<Menu> = { value: new Menu() };
            expect(menu_list.loadMenuByParams(menu, new Menu(0, 0, 'NAME_ROOT', 'LABEL_ROOT', 'TITLE_ROOT', 'LINK_ROOT', 'PAGE_ROOT', true))).toBe(true);
            expect(menu.value.isEqual(root)).toBe(true);
        };

        const onTestFoundMenu1 = () => {
            const menu: Ref<Menu> = { value: new Menu() };
            expect(menu_list.loadMenuByParams(menu, new Menu(0, 0, 'NAME_MENU-1', 'LABEL_MENU-1', 'TITLE_MENU-1', 'LINK_MENU-1', 'PAGE_MENU-1', true))).toBe(true);
            expect(menu.value.isEqual(menu_1)).toBe(true);
        };

        const onTestFoundMenu2 = () => {
            const menu: Ref<Menu> = { value: new Menu() };
            expect(menu_list.loadMenuByParams(menu, new Menu(0, 0, 'NAME_MENU-2', 'LABEL_MENU-2', 'TITLE_MENU-2', 'LINK_MENU-2', 'PAGE_MENU-2', true))).toBe(true);
            expect(menu.value.isEqual(menu_2)).toBe(true);
        };

        const onTestNotFound = () => {
            const menu: Ref<Menu> = { value: new Menu() };
            expect(menu_list.loadMenuByParams(menu, new Menu(0, 0, 'NAME_NOT_FOUND', 'LABEL_NOT_FOUND', 'TITLE_NOT_FOUND', 'LINK_NOT_FOUND', 'PAGE_NOT_FOUND', false))).toBe(false);
            expect(menu.value.isEqual(new Menu())).toBe(true);
        };

        onTestFoundRoot();
        onTestFoundMenu1();
        onTestFoundMenu2();
        onTestNotFound();
    });
});
