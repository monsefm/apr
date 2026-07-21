export const state = () =>({
    token: "",
    refresh: "",
    username: "",
    email: "",
    perfil: "",
    institucion: "",
    codigo_municipio: "",
    municipio: "",
    primer_acceso: ""

});

export const mutations = {   
    putToken(state, payload){
        state.token = payload;
    },
    putRefresh(state, payload){
        state.refresh = payload;
    },
    putUsername(state, payload){
        state.username = payload;
    },
    putEmail(state, payload){
        state.email = payload;
    },
    putPerfil(state, payload){
        state.perfil = payload;
    },
    putInstitucion(state, payload){
        state.institucion = payload;
    },
    putCodmunicipio(state, payload){
        state.codigo_municipio = payload;
    },
    putMunicipio(state, payload){
        state.municipio = payload;
    },
    putPrimeracceso(state, payload){
        state.primer_acceso = payload;
    },

    logout(state){
        state.token = "";
        state.refresh = "";
        state.username = "";
        state.email = "";
        state.perfil = "";
        state.institucion = "";
        state.codigo_municipio = "";
        state.municipio = "";
        state.primer_acceso = "";
    }
}