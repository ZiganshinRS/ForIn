export default function orderByProps(obj, order) {
  const result = [];
  const usedKeys = new Set();

  for (let i = 0; i < order.length; i += 1) {
    const key = order[i];
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result.push({ key, value: obj[key] });
      usedKeys.add(key);
    }
  }

  const restKeys = [];

  for (const key in obj) {
    if (!usedKeys.has(key)) {
      restKeys.push(key);
    }
  }

  restKeys.sort();

  for (let i = 0; i < restKeys.length; i += 1) {
    const key = restKeys[i];
    result.push({ key, value: obj[key] });
  }

  return result;
}
