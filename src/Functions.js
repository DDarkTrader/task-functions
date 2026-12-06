/**
 * 1. Фильтр: отбирает числа больше num
 */
export function higherThan(num) {
    return function (element) {
        return element > num;
    };
}

/**
 * 2. Фильтр: отбирает строки, содержащие подстроку substr
 */
export function hasSubstring(substr) {
    return function (element) {
        return element.includes(substr);
    };
}

/**
 * 3. Функция умножения (каррирование)
 */
export function multiply(num) {
    return function (multiplier) {
        return num * multiplier;
    };
}
