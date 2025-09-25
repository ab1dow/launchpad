
// analytics-placeholder.js
// Это пустой шаблон для подключаемой аналитики.
// Замените на Google Analytics / Yandex Metrika / Plausible и т.д.
// Пример: window.trackEvent('event_name', {key:'value'});
window.trackEvent = function(name, props){
  console.log('TRACK', name, props || {});
};
