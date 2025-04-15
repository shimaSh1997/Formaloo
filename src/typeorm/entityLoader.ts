// import { globSync } from 'glob';
// import { join } from 'path';

// export async function loadEntities(): Promise<any[]> {
// 	let entities: any[] = [];
// 	const entityFiles = globSync(join(__dirname, '../modules/**/*entity.ts'));

// 	for await (const file of entityFiles) {
// 		const module = await import(file);
// 		const entity = Object.keys(module)
// 			.filter((key) => {
// 				return !key.search(/^.*Entity$/);
// 			})
// 			.map((key) => module[key]);
// 		if (entity) {
// 			entities = [...entity, ...entity];
// 		}
// 	}

// 	return entities;
// }
