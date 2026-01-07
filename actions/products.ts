'use server'

import WooCommerceRestApi from 'woocommerce-rest-ts-api'

const wooCommerce = new WooCommerceRestApi({
    url: 'http://web-prodigies-yeezy.local/',
    consumerKey: process.env.WC_CONSUMER_KEY as string,
    consumerSecret: process.env.WC_CONSUMER_SECRET as string,
    version: 'wc/v3',

})

export const getProducts = async () => {
    const products = await wooCommerce.get('products', {
        per_page: 20,
    })
    return products.data
}