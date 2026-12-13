import productReducer from './slices/productSlice';
import categoryReducer from './slices/categorySlice';
import authReducer from './slices/authSlice';

const shopReducers = {
    product: productReducer,
    category: categoryReducer,
    auth: authReducer,
};

export default shopReducers;
