import { WebComponent } from '../index.js';
import { loader, ajax, cart, local, tax } from '../index.js';

// Config
const config = await loader.config('default');

// Language
const language = await loader.language('common/cart');

customElements.define('common-cart', class extends WebComponent {
    async render() {
        let data = new Map();

        data.set('products', cart.getProducts());
        data.set('quantity', cart.countProducts());
        data.set('total', cart.getTotal());

        data.set('currency', local.get('currency'));

        return loader.template('common/cart', [ data, language, config ]);
	}
	


	
    async deleteProduct(e) {
        e.preventDefault();

		console.dir(e.target);

		await ajax.post('action.php?route=checkout/cart.delete&language=' + local.get('language'), {
			data: new FormData(this.form),
			handleSend: () => {
				e.target.submitter.state.submitting = true;
			},
			handleComplete: () => {
				e.target.submitter.state.submitting = false;
			},
            handleSuccess: (json) => {
                console.log(json);

                if (json['redirect']) {
                    //location = json['redirect'];
                }

                if (json.error) {
                    this.form.state.error = json.error;
                }

                if (json.success) {
                    this.form.state.success = json.success;

					this.update();
                }
            },
            handleError: (xhr, ajaxOptions, thrownError) => {
                console.log(thrownError + "\r\n" + xhr.statusText + "\r\n" + xhr.responseText);
            }
        });
    }
});