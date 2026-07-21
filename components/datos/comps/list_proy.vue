<template>   
    <div>
        <v-container fluid>
            <v-row class="content-1" style="padding-bottom: 3rem;">                
                <v-col cols=12 md=6>
                    <v-container align="left" class="context-box1-new" fluid>
                        <div class="context-box1-icon">
                             <LogoIcon /> 
                        </div>
                        <div class="context-box1-info">             
                            <h2 class="content-title">Nuevo componente</h2> 
                            <p class="subtitle-2 user-subtitle">CÓDIGO SSR: <span class="user-subtitle-detail">{{currentSSR}}</span></p> 
                            <p style="margin-top: 0.2rem;" class="subtitle-2 user-subtitle">USUARIO: <span class="user-subtitle-detail">{{accountUser.username}} [{{accountUser.profile}}]</span></p>
                        </div>      
                    </v-container>
                </v-col>
                <v-col cols=12 md=6>
                    <v-container align="right" class="context-box1" fluid>   
                        <div class="breadcrumbs-div">  
                            <v-breadcrumbs :items="breadcrumbs_items" class="breadcrumbs" style="background-color: transparent!important;">
                                <template v-slot:item="{ item }">
                                <v-breadcrumbs-item
                                    @click="goComponent(item.component)"
                                    href="#"
                                    :disabled="item.disabled"
                                >
                                    {{ item.text}}
                                </v-breadcrumbs-item>
                                </template>
                            </v-breadcrumbs>
                        </div>
                    </v-container>
                </v-col>                               
            </v-row>
            <v-row style="background: #F5F5F5;" data-aos="fade-right" data-aos-duration="1000">              
                <v-col cols=12>
                    <v-container class="context-box2" fluid> 
                        <v-row class="new-comp-box">
                            <v-col cols=12 sm=12 md=3 v-if="cedeus_admin || user && (user.institucion !== 'SISS')">
                                <v-card key=1  class="comp-card" color="#D5D5D5" @click="goComponent('FormInv', 'p')">                                                   
                                    <div class="d-flex flex-no-wrap justify-space-between">
                                        <v-avatar class="comp-card-avatar">
                                            <v-icon color="#0B183A">mdi-plus-circle</v-icon> 
                                        </v-avatar>
                                        <v-card-title class="comp-card-title"><p class="comp-card-title-da">AGREGAR INICIATIVA DE INVERSIÓN PROYECTADA</p></v-card-title>  
                                    </div>
                                </v-card>
                            </v-col>                                                                                                                                                                          
                        </v-row> 
                        <v-row class="new-comp-box2" style="text-align: left!important;">
                            <v-col cols=12 class="col-nospace">
                                <v-container align=left fluid>
                                    <span class="new-comp-title">INICIATIVAS DE INVERSIÓN REGISTRADAS</span>   
                                    <hr class="new-hr">                                                      
                                    <v-row>
                                        <v-col cols=12>
                                            <p v-if="existeInversion === false" class="comp-message">No existen iniciativas de inversión relacionadas</p>
                                            <div v-else-if="existeInversion === true" >
                                                <v-expansion-panels class="comp-list" v-model="activePanel1" accordion>
                                                        <v-expansion-panel :key="iniciativas_inversion.id"  v-for="iniciativas_inversion in comp_inversion" v-if="cedeus_admin || user && (user.institucion !== 'SISS')">
                                                        <v-expansion-panel-header class="comp-list-header">
                                                            <div>{{iniciativas_inversion.codigo_bip ? iniciativas_inversion.codigo_bip : 'SIN CÓDIGO BIP'}} | {{iniciativas_inversion.nombre_sistema_proyectado}}</div>                                                                            
                                                            <template v-slot:actions>
                                                                <v-icon color="#0B183A" @click.stop="editItem(iniciativas_inversion.id, 'FormInv', 'p')">mdi-pencil</v-icon>
                                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                                            </template>
                                                        </v-expansion-panel-header>
                                                        <hr class="new-hr">
                                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                                            <v-row>  
                                                                <v-col sm=12 class="col-space"><p class="view-label">Código proyectado: <span class="view-text">{{iniciativas_inversion.codigo_id_ssr_proyectado}}</span></p></v-col>
                                                                <v-col sm=12 class="col-space"><p class="view-label">Nombre sistema proyectado: <span class="view-text">{{iniciativas_inversion.nombre_sistema_proyectado}}</span></p></v-col>
                                                                <v-col sm=12 class="col-space"><p class="view-label">Etapa proyectado: <span class="view-text">{{iniciativas_inversion.etapa_inversion_proyectado}}</span></p></v-col>                                                                                
                                                            </v-row>
                                                        </v-expansion-panel-content>
                                                    </v-expansion-panel>                                                                                                                                        
                                                </v-expansion-panels>
                                            </div> 
                                            <div v-else class="loading-box">
                                                <v-progress-circular                                                                
                                                :size="30"
                                                :width="5"
                                                color="primary"
                                                indeterminate                                                                
                                                ></v-progress-circular>
                                            </div>  
                                        </v-col>
                                    </v-row>                                           
                                </v-container>
                            </v-col> 
                        </v-row>    
                    </v-container>
                </v-col>
            </v-row>
        </v-container>           
    </div>
</template>


<script>
import LogoIcon from "@/assets/icons/logo_icon"

export default {
  components: {LogoIcon},
   data() {
        return {
            user: null,
            accountUser:{
                username: '',
                profile: ''
            }, 
            currentSSR: (this.$store.state.component.ssr_code !== null)?this.$store.state.component.ssr_code:null,
            currentProyect: (this.$store.state.component.id_proyect !== null)?this.$store.state.component.id_proyect:null,
            cedeus_admin: false,                                
            breadcrumbs_items: [
                { text: 'Registros activos', component: 'ListadoDatos', disabled: false },
                { text: 'SSR', component: 'OptVer', disabled: false },  
                { text: 'Nuevo componente', component: 'ListadoProyInvs', disabled: true },             
            ], 
            activePanel1: null,           
            existeInversion: '',
            comp_inversion: []                               
        };
    },
    async mounted(){
        this.user = this.$auth.$storage.getUniversal("user");    
        this.accountUser.username = this.$store.state.login.username;
       
        if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion === ''){
            this.accountUser.profile = this.$store.state.login.perfil;
            this.cedeus_admin = true;
        }
        else if(this.$store.state.login.perfil === 'USUARIO' && this.$store.state.login.institucion === ''){
            this.accountUser.profile = this.$store.state.login.perfil;
            this.cedeus_admin = false;
        }
        else if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion !== ''){
            this.accountUser.profile = this.$store.state.login.perfil + '-' +this.$store.state.login.institucion;
        }
        else{
             this.accountUser.profile = this.$store.state.login.institucion;
        } 

        if(this.accountUser.profile === '' && !this.$store.state.login.username){
            if(this.user.institucion === ''){
                this.accountUser.profile = this.user.perfil;
            }
            else if(this.user.perfil === 'ADMIN' && this.user.institucion !== ''){
                this.accountUser.profile = this.user.perfil + '-' +this.user.institucion;
            }
            else{
                this.accountUser.profile = this.user.institucion;
            }           
            this.accountUser.username = this.user.username;
            if(this.user.perfil === 'ADMIN' && this.user.institucion === ''){
                this.cedeus_admin = true;
            }
        }


        // console.log('currentSSR: '+this.currentSSR); 
        // console.log('currentProyect '+this.currentProyect)      
        // console.log('this.$store.state.component.ssr_option: '+this.$store.state.component.ssr_option);
        // console.log('this.$store.state.component.tab_actived: '+this.$store.state.component.tab_actived);
        
        if(this.currentSSR){
            this.breadcrumbs_items[1].text = this.currentSSR;           

            await this.statusTable(this.currentSSR);
            
            this.existeInversion = (this.$store.state.component.status_data && (parseInt(this.$store.state.component.status_data.inv_p) > 0))?true:false;
            this.loadData();
        } 
    },
    methods:{ 
        async statusTable(ssr){           
            await this.$axios.get('statusTables/?ssr='+ssr)
            .then(response => {  
                this.$store.commit("component/putStatusData", null); 
                this.$store.commit("component/putStatusData", response.data); 
            })
        },
        goComponent(val, opt=null){  
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null); 
            this.$store.commit("component/putStatusData", null); 
            this.$store.commit("component/putID", null);             

            this.$store.commit("component/putSSRcode", this.currentSSR);  
            
            if(opt === 'p'){
                this.$store.commit("component/putTipoInv", opt); 
                this.$store.commit("component/putIDProyect", this.currentProyect); 
            }
            if(val === 'OptVer'){
                this.$store.commit("component/putSSRoption", 'p'); 
                this.$store.commit("component/putIDProyect", this.currentProyect); 
            }

            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
           
        },        
        editItem(id, component, opt=null){
            this.$store.commit("component/putSSRcode", null);            
            this.$store.commit("component/putID", null); 
            
            this.$store.commit("component/putSSRcode", this.currentSSR);            
            this.$store.commit("component/putID", id); 

            if(opt === 'p'){
                this.$store.commit("component/putTipoInv", opt); 
                this.$store.commit("component/putIDProyect", this.currentProyect); 
            }

            this.$store.commit("component/changeComponent", component); 
            this.$emit('current-component',component) 
            
        },
        async loadData(){  
            if(this.cedeus_admin || (this.user && user.institucion !== 'SISS')){               
                if(this.$store.state.component.status_data.inv_p > 0) {   this.loadInv();   }
            }           
        },  
        //INICIATIVA INVERSION METHODS
        async loadInv(){     
            this.comp_inversion = [];          
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {                    
                    await this.$axios.get("inversion/?ssr=" + this.currentSSR + '&opt=p', header)
                    .then((response) => { 
                         response.data.forEach(item => {  
                            this.comp_inversion.push(
                                {                                    
                                    id: item.id,
                                    codigo_id_ssr_activa: item.codigo_id_ssr_activa,                                    
                                    codigo_bip:item.codigo_bip, 
                                    nombre_sistema_activo:item.nombre_sistema_activo, 
                                    estado_inversion_activo:item.estado_inversion_activo,                        
                                    codigo_id_ssr_proyectado:item.codigo_id_ssr_proyectado,
                                    nombre_sistema_proyectado: item.nombre_sistema_proyectado,
                                    etapa_inversion_proyectado:item.etapa_inversion_proyectado 
                                }
                            )                           
                        });           
                    })
                    .catch(error => {
                        console.log('error Iniciativas Inversiones')
                    })      
                }
        },        
    }
}


</script>

<style lang="scss" scoped>
#tab-1[data-v-0fc64ebe], #tab-2[data-v-0fc64ebe] {
  background: $lightGrey!important;
}

.theme--light.v-tabs > .v-tabs-bar .v-tab:not(.v-tab--active), .theme--light.v-tabs > .v-tabs-bar .v-tab:not(.v-tab--active) > .v-icon, .theme--light.v-tabs > .v-tabs-bar .v-tab:not(.v-tab--active) > .v-btn, .theme--light.v-tabs > .v-tabs-bar .v-tab--disabled {
  color: $lightGrey!important;
}

.datos-tabs {
	font-weight: 600!important;
    text-align: center!important;
}
#tab-1, #tab-2{
     background: $lightGrey!important;
}

.sub-2{
    font-family: 'Libre Franklin';
    font-style: normal;
    font-weight: 600;
    font-size: 16px;
    line-height: 22px;    
    text-transform: uppercase;
    color: rgba(0, 0, 0, 0.87);
}
.sub-3{
    font-size: 14px!important;
    text-transform: none!important;
    font-weight: 400!important;
}
.new-hr{
    background-color: #D5D5D5;
    border: 1px solid transparent !important;
}

.new-comp-box{
    margin-top: 2rem!important;
    text-align: center;
}

.new-comp-box2{
    margin-top: 3rem!important;
}

.comp-card{    
    height: 100%;
    text-align: center!important;
    transition: transform 0.3s ease-in-out;    
}

.comp-card:hover{
    transform: scale(1.05);
}
.comp-card-avatar{
    margin-top:1rem;    
}

.comp-card-title{
    padding: 0rem 1rem 1.5rem 1rem!important;
    margin: auto;    
    
}

.comp-card-title p{
    font-family: 'Libre Franklin';
    font-size: 13px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 1.25px;    
    color: $darkBlue;
}

.comp-card-title-da{
    word-break: initial!important;
}
.new-comp-title{  
    font-family: 'Libre Franklin';
    font-size: 15px;
    font-weight: 650;
    line-height: 40px;
    letter-spacing: 1px;
    text-align: left;
}
.comp-message{ 
    font-size: 15px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: left;
}

.comp-list{
    background-color: $lightGrey!important;
    background: $lightGrey!important;
    padding-bottom: 2rem;
}

.comp-list .v-expansion-panels .v-expansion-panel {
	background-color: $lightGrey!important;
}


.comp-list-header{
    text-align: left;
    color: $darkBlue;
    background-color: $lightGrey!important;
    background: $lightGrey!important;
    font-weight: 600;
}

.comp-list-content{
    padding-top: 16px !important;
    background-color: $lightGrey!important;
    background: $lightGrey!important;
}

.v-item-group{
    position: initial!important;
}

.view-label{
    color: $darkBlue;
    font-size: 15px;
    font-weight: 600;
}

.view-text{   
    font-weight: 400!important;
}

.v-expansion-panel--active > .v-expansion-panel-header--active .v-expansion-panel-header__icon:not(.v-expansion-panel-header__icon--disable-rotate) .v-icon.mdi-pencil{
	transform: none !important;
}

.loading-box{
    margin-top:1rem;
    text-align: center;
}
</style>