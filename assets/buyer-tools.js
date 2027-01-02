(() => {
  const number = (form, name) => Number(new FormData(form).get(name));
  const money = new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0});
  const field = document.querySelector('#field-scenario');
  if (field) field.addEventListener('input', () => {
    const techs=number(field,'techs'), hours=number(field,'hours'), rate=number(field,'rate');
    field.querySelector('output').textContent = techs && hours && rate
      ? money.format(techs*hours*52*rate)+' estimated annual value of time'
      : 'Enter your assumptions to see the estimate.';
  });
  const poly = document.querySelector('#poly-scenario');
  if (poly) poly.addEventListener('input', () => {
    const visits=number(poly,'visits'), conversion=number(poly,'conversion'), order=number(poly,'order'), lift=number(poly,'lift');
    poly.querySelector('output').textContent = visits && order && conversion && lift
      ? money.format(visits*(conversion/100)*(lift/100)*order)+' hypothetical additional monthly revenue'
      : 'Enter your assumptions to see the scenario.';
  });
  const scope = document.querySelector('#build-scope');
  if (scope) scope.addEventListener('submit', e => {
    e.preventDefault();
    const data=new FormData(scope);
    const body='Surface: '+data.get('surface')+'\nProject type: '+data.get('type')+'\nTimeline: '+data.get('timeline')+'\nNotes: '+data.get('notes');
    location.href='mailto:michelletrendsetters@gmail.com?subject='+encodeURIComponent('Software project inquiry')+'&body='+encodeURIComponent(body);
  });
})();
