import React, { useReducer, useEffect } from 'react'
import axios from 'axios';

const actions = {
  FETCH_INIT: 'FETCH_INIT',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_FAILURE: 'FETCH_FAILURE',
};

const initialState = {
  data: [],
  loading: true,
  error: null,
};

const postsReducer = (state, action) => {
    switch(action.type){
        case actions.FETCH_INIT:
            return{
                ...state, data: [], loading: true, error: null
            }
        case actions.FETCH_SUCCESS:
            return{
             ...state, data :action.payload, loading: false
            }
        case actions.FETCH_FAILURE:
            return{
                ...state, data: [], loading: false, error: actions.payload
            }
        default : 
            return state;
    }
};

const useReducerApi = (url) => {
    const [state, dispatch] = useReducer(postsReducer, initialState);
    useEffect(() => {
        dispatch({ type: actions.FETCH_INIT });
        axios.get(url).then((response)=>{
            //console.log(response.data);
            dispatch({type : actions.FETCH_SUCCESS, payload: response.data})
        }).catch((error)=>{
            dispatch({type : actions.FETCH_FAILURE, payload: error.message})
        })
    }, [url]);
  return {...state}
}

export default useReducerApi