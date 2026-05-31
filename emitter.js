'use strict';

function createEmitter() {
  const listeners = {};

  return {
    on(event, callback) {
      if (typeof event !== 'string' || event === '') {
        throw new TypeError('on: event must be a non-empty string');
      }
      if (typeof callback !== 'function') {
        throw new TypeError('on: callback must be a function');
      }

      if (!listeners[event]) {
        listeners[event] = [];
      }
      listeners[event].push(callback);

     
    },

   

  

    emit(event, data) {
      if (!listeners[event]) return;

      const fns = listeners[event].slice();
      for (let i = 0; i < fns.length; i++) {
        fns[i](data);
      }

      
    },
  };
}

module.exports = { createEmitter };
