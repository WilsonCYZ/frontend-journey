// storage.js
const storage = {
  /**
   * 存值
   * @param {string} key
   * @param {*} value       任意可 JSON 序列化的值
   * @param {number} [ttl]  过期时间（毫秒），不传则永不过期
   */
  set(key, value, ttl) {
    const data = {
      value,
      expires: ttl ? Date.now() + ttl : null
    };
    localStorage.setItem(key, JSON.stringify(data));
  },

  /**
   * 取值，过期自动删除并返回 null
   * @param {string} key
   * @param {*} [defaultValue]  取不到时的默认值
   */
  get(key, defaultValue = null) {
    const raw = localStorage.getItem(key);
    if (raw === null) return defaultValue;

    try {
      const data = JSON.parse(raw);

      // 兼容旧数据：不是我们封装的结构，直接返回原字符串
      if (data === null || typeof data !== 'object' || !('value' in data)) {
        return raw;
      }

      // 检查过期
      if (data.expires !== null && Date.now() > data.expires) {
        localStorage.removeItem(key);
        return defaultValue;
      }

      return data.value;
    } catch (e) {
      // JSON 解析失败，说明不是封装过的数据，原样返回
      return raw;
    }
  },

  /** 删除单个 */
  remove(key) {
    localStorage.removeItem(key);
  },

  /** 清空当前源全部数据 */
  clear() {
    localStorage.clear();
  },

  /** 是否存在（未过期） */
  has(key) {
    return this.get(key) !== null;
  },

  /** 获取所有 key */
  keys() {
    return Object.keys(localStorage);
  },

  /** 获取所有数据（解析后） */
  getAll() {
    const result = {};
    for (const key of Object.keys(localStorage)) {
      result[key] = this.get(key);
    }
    return result;
  }
};

export default storage;