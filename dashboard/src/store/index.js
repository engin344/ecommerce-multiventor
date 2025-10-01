import {configureStore} from '@reduxjs/toolkit'
import rootReducer from './rootReducers'
import { getDefaultNormalizer } from '@testing-library/dom'


const store = configureStore({

    reducer : rootReducer,
    middleware : getDefaultMiddleware => {
        return getDefaultMiddleware({
            serializableCheck: false
        })
    },
    devTools: true

})
export default store