import { connect } from 'datocms-plugin-sdk';
import { paint } from './view.js';

const ID = 'supplementClaimCheck';
let resizing = false;
const draw = (ctx) => {
  if (!resizing) { ctx.startAutoResizer(); resizing = true; }
  const value = ctx.fieldPath.split('.').reduce((o, k) => (o == null ? o : o[k]), ctx.formValues);
  paint(document.getElementById('root'), typeof value === 'string' ? value : '');
};

connect({
  manualFieldExtensions: () => [{ id: ID, name: 'Supplement claim check', type: 'addon', fieldTypes: ['string', 'text'] }],
  renderFieldExtension(id, ctx) { if (id === ID) draw(ctx); },
  renderConfigScreen(ctx) {
    ctx.startAutoResizer();
    document.getElementById('root').textContent = 'No settings. Open a text field in a model, go to Presentation, and add "Supplement claim check" as a field add-on.';
  },
});
