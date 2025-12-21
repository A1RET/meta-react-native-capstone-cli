import { MenuItems } from '../types';

import { open } from 'react-native-nitro-sqlite';

const db = open({ name: 'little_lemon' });

export async function createTable() {
    try {
        db.execute(
            'create table if not exists menuitems (id integer primary key not null, title text, price text, description text, image text, category text);',
        );
    } catch (e) {
        console.error(
            e instanceof Error
                ? e.message
                : 'Something went wrong executing SQL commands: createTable',
        );
    }
}

export async function getMenuItems() {
    try {
        let { rows } = db.execute('select * from menuitems', []);

        return (rows?._array as MenuItems) || [];
    } catch (e) {
        console.error(
            e instanceof Error
                ? e.message
                : 'Something went wrong executing SQL commands: getMenuItems',
        );
    }
}

export function saveMenuItems(menuItems: MenuItems) {
    const sqlQuery = `insert into menuitems (id, title, price, description, image, category) values ${menuItems
        .map(
            item =>
                `(${item.id}, "${item.title}", "${item.price}", "${item.description}", "${item.image}", "${item.category}")`,
        )
        .join(', ')}`;

    db.execute(sqlQuery);
}

export async function filterByQueryAndCategories(query: string, activeCategories: string[]) {
    const { rows } = db.execute(
        `select * from menuitems where title like ? and category in ('${activeCategories.join(
            "','",
        )}')`,
        [`%${query}%`],
    );

    return rows?._array as MenuItems;
}
