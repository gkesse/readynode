import MenuFactory, { Menu } from '@readynode/server/web/frontend/readydev/menu/Menu';

describe('TestServerReadydevMenuFactory', () => {
    it('Test_Menu_Factory_Par_Defaut', () => {
        const menu_factory = new MenuFactory();
        const menu = menu_factory.getMenu();
        const menu_list = menu_factory.getMenuList();

        expect(menu.isEqual(new Menu())).toBe(true);
        expect(menu_list.length >= 3).toBe(true);
    });

    it('Test_Erreur_Menu_Introuvable', () => {
        const DEF_MSG_EXCEPTION = 'Le menu est introuvable.';

        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        expect(() => {
            new MenuFactory('LINK_INCONNU');
        }).toThrow(DEF_MSG_EXCEPTION);

        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(DEF_MSG_EXCEPTION));
        logSpy.mockRestore();
    });

    it('Test_Menu_Trouve', () => {
        interface Result {
            m_name: string;
            m_label: string;
            m_title: string;
            m_is_active: boolean;
        }

        interface Param {
            m_link: string;
            m_result: Result;
        }

        const params: Param[] = [
            {
                m_link: '',
                m_result: {
                    m_name: 'home',
                    m_label: 'Accueil',
                    m_title: 'Accueil',
                    m_is_active: false
                }
            },
            {
                m_link: '/',
                m_result: {
                    m_name: 'home',
                    m_label: 'Accueil',
                    m_title: 'Accueil',
                    m_is_active: false
                }
            },
            {
                m_link: '/home',
                m_result: {
                    m_name: 'home',
                    m_label: 'Accueil',
                    m_title: 'Accueil',
                    m_is_active: false
                }
            },
            {
                m_link: '/home/cv',
                m_result: {
                    m_name: 'cv',
                    m_label: 'CV',
                    m_title: 'CV',
                    m_is_active: true
                }
            },
            {
                m_link: '/home/cv/curriculum-viate',
                m_result: {
                    m_name: 'cv',
                    m_label: 'Curriculum vitae',
                    m_title: 'Curriculum vitae',
                    m_is_active: true
                }
            },
            {
                m_link: '/home/cv/dossier-competences',
                m_result: {
                    m_name: 'cv',
                    m_label: 'Dossier Compétences',
                    m_title: 'Dossier Compétences',
                    m_is_active: true
                }
            },
            {
                m_link: '/home/presentation',
                m_result: {
                    m_name: 'presentation',
                    m_label: 'Présentation',
                    m_title: 'Présentation',
                    m_is_active: true
                }
            },
            {
                m_link: '/home/tutoriels',
                m_result: {
                    m_name: 'tutoriels',
                    m_label: 'Tutoriels',
                    m_title: 'Tutoriels',
                    m_is_active: true
                }
            },
            {
                m_link: '/home/admin',
                m_result: {
                    m_name: 'admin',
                    m_label: 'Admin',
                    m_title: 'Admin',
                    m_is_active: true
                }
            },
            {
                m_link: '/home/connexion',
                m_result: {
                    m_name: 'connexion',
                    m_label: 'Connexion',
                    m_title: 'Connexion',
                    m_is_active: true
                }
            }
        ];

        for (const param of params) {
            const menu_factory = new MenuFactory(param.m_link);
            const menu = menu_factory.getMenu();
            const menu_list = menu_factory.getMenuList();
            expect(menu.getName()).toBe(param.m_result.m_name);
            expect(menu.getLabel()).toBe(param.m_result.m_label);
            expect(menu.getTitle()).toBe(param.m_result.m_title);
            expect(menu.isActive()).toBe(param.m_result.m_is_active);
            expect(menu_list.length >= 3).toBe(true);
        }
    });
});
