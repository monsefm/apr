export const state = () =>({
    currentComponent: null,
    id: null,
    ssr_option: null,
    ssr_code: null,
    id_proyect: null,
    status_data: null,
    ssr_name: null,  
    tab_actived: null,
    tipo_da: 'sub',
    tipo_inv: 'a'
});

export const mutations = {   
    changeComponent(state, payload) {
        state.currentComponent = payload;
    },
    putID(state, payload) {
        state.id = payload;
    },
    putSSRoption(state, payload) {
        state.ssr_option = payload;
    },
    putSSRcode(state, payload){
        state.ssr_code = payload;
    },
    putIDProyect(state, payload){
        state.id_proyect = payload;
    },
    putStatusData(state, payload){
        state.status_data = payload;
    },
    putSSRName(state, payload){
        state.ssr_name = payload;
    },
    putSSRName(state, payload){
        state.ssr_name = payload;
    },
    putTipoDA(state, payload){
        state.tipo_da = payload;
    },
    putTipoInv(state, payload){
        state.tipo_inv = payload;
    },
    putTabActived(state, payload){
        state.tab_actived = payload;
    },
    cleanData(state){
        state.currentComponent = null;
        state.id = null;
        state.ssr_option = null; 
        state.ssr_code = null;
        state.id_proyect = null;
        state.status_data = null;   
        state.ssr_name = null;
        state.tipo_da = 'sub';
        state.tipo_inv = 'a';
        state.tab_actived = null;

    }
}

