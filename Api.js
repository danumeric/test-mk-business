/*
    task
    1. Напишите функцию подготовки строки, которая заполняет шаблон данными из указанного объекта
    2. Пришлите код целиком, чтобы можно его было проверить
    3. Придерживайтесь code style текущего задания
    4. По необходимости - можете дописать код, методы
    5. Разместите код в гите и пришлите ссылку
*/

/**
 * Класс для работы с API
 *
 * @author		User Name 
 * @version		v.1.0 (dd/mm/yyyy)
 */
class Api
{
    constructor() 
    {

    }

    /**
     * Заполняет строковый шаблон template данными из объекта object
     *
     * @author		User Name 
     * @version		v.1.0 (dd/mm/yyyy)
     * @param		{object} object
     * @param		{string} template
     * @return		{string}
     * @throws		{Error} - Если object не является валидным объектом
     * @throws		{Error} - Если template не является строкой
     * @throws		{Error} - Если в объекте отсутствует свойство, указанное в шаблоне
     */
    get_api_path(object, template)
    {
        if (!object || typeof object !== 'object') {
            throw new Error('Неверный формат объекта ключей');
        }

        if (!template || typeof template !== 'string') {
            throw new Error('Шаблон должен быть строокой');
        }

        let result = template;

        // Ищем все плейсхолдеры вида %key% и заменяем их значениями из объекта
        const matches = template.match(/%([^%]+)%/g);
        
        if (matches) {
            matches.forEach(match => {
                const key = match.slice(1, -1); // Убираем % с обеих сторон
                
                if (object.hasOwnProperty(key)) {
                    const value = encodeURIComponent(String(object[key]));
                    result = result.replace(new RegExp(match, 'g'), value);
                } else {
                    throw new Error(`Свойство ${key} не найдено в объекте ключей замены`);
                }
            });
        }

        return result;
    }

    /**
     * Генерирует массив API путей для всех шаблонов
     *
     * @author		User Name 
     * @version		v.1.0 (dd/mm/yyyy)
     * @param		{object} object - Объект с данными для подстановки
     * @param		{string[]} templates - Массив строк-шаблонов с плейсхолдерами %key%
     * @return		{string[]} - Массив готовых строк с подставленными значениями
     * @throws		{Error} - Если templates не является массивом
     */
    get_api_paths(object, templates)
    {
        if (!Array.isArray(templates)) {
            throw new Error('Шаблоны должны быть массивом');
        }
    
        return templates.map((template) => {
         return this.get_api_path(object, template);
        });
    }

}

const user =
{
    id		: 20,
    name	: 'John Dow',
    role	: 'QA',
    salary	: 100
};

const api_path_templates =
[
    "/api/items/%id%/%name%",
    "/api/items/%id%/%role%",
    "/api/items/%id%/%salary%"
];

const api = new Api();

let api_paths = api_path_templates.map((api_path_template) =>
{
    return api.get_api_path(user, api_path_template);
});

console.log(JSON.stringify(api_paths));

// Ожидаемый результат
const expected_result = ["/api/items/20/John%20Dow","/api/items/20/QA","/api/items/20/100"];


/* Тесткейс с выводом ошибки

const wrong_api_path_templates =
[
    "/api/items/%wrong%/%123%",
    "/api/items/%id%/%role%",
    "/api/items/%id%/%salary%"
];

let api_paths = wrong_api_path_templates.map((api_path_template) =>
   {
       return api.get_api_path(user, api_path_template);
   });
*/