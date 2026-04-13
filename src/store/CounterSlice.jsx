import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"



//const initialState ={value : 0};
const statusAuth = localStorage.getItem("isAuthenticated") === "true";

const initialState ={
    products : [],
    loading : false,
    error:null,
    cartItems : [],
    isAuthenticated :statusAuth,
    loginstore :null
}

export const fetchproduct = createAsyncThunk("products/fetchProduct",async (url) =>{
    const res = await fetch(url);
    const data = await res.json();

    return data;
})

 const productSlice = createSlice({
    name:"products",
    initialState,
    reducers :{
        addtocart : (state,action)=>{
           
            const existing = state.cartItems.find(item => item.id === action.payload.id);
             
            if(existing){
                existing.quantity += 1;
            }
            else{
                state.cartItems.push({
                    ...action.payload, quantity : 1,
                });
            }
            console.log("action",state.cartItems[1])
        },
        removeItem :(state,action)=>{
           state.cartItems = state.cartItems.filter(item =>item.id !== action.payload)
        },

        updateItem :(state,action)=>{
            const {id , type } = action.payload;
            const item = state.cartItems.find(e => e.id === id);

            if(item){
                if(type === "INC"){
                    item.quantity += 1
                }
                else if (type === "DEC"){
                   item.quantity = item.quantity > 1 ?item.quantity - 1:1
                }
            }

        },
        loginSuccess : (state,action) =>{
            state.isAuthenticated = true;
            state.loginstore = action.payload;
            localStorage.setItem("isAuthenticated",true);
        },
        logOut : (state)=>{
            state.isAuthenticated = false;
            state.loginstore = null;
            localStorage.removeItem("isAuthenticated");
        }
    },
    extraReducers :(builder) => {
        builder
        .addCase(fetchproduct.pending,(state)=>{
            state.loading = true;
        })
        .addCase(fetchproduct.fulfilled,(state,action)=>{
            state.loading =false;
            state.products = action.payload.products;
            
        })
        .addCase(fetchproduct.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.error.message;
        })
        }
})


// const counterSlice = createSlice({
//     name:'products', initialState,
//     reducers:{
//         increment : (state) =>{
//             state.value += 1;
//         },
//         decrement : (states)=>{
//             states.value -= 1;
//         },
//         incrementByAmount : (state,actions)=>{
//             state.value += actions.payload
//         }
//     },
// })

//export productSlice.reducer;

//export const { increment,decrement,incrementByAmount } = counterSlice.actions;
export const { addtocart , removeItem , updateItem , loginSuccess, logOut} = productSlice.actions;
export default productSlice.reducer;
