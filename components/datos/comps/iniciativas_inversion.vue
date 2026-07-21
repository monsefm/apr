<template>
    <div>
        <v-container fluid>
            <v-row class="content-1" style="padding-bottom:3rem;">                              
                <v-col cols=12 md=6>
                    <v-container align="left" class="context-box1-new" fluid>
                        <div class="context-box1-icon">
                             <LogoIcon /> 
                        </div>
                        <div class="context-box1-info">             
                            <h2 class="content-title">{{title_component}}</h2> 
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
            <!-- <transition name="slide-fade" :duration="1000" >  !loader_data-->
            <v-row style="background: #F5F5F5;" data-aos="fade-right" data-aos-duration="1000"> 
                <v-col cols=12 class="new-data-box">
                                <v-alert
                                    border="bottom"
                                    color="#2FAFAF!important"                                   
                                    type="warning"
                                    icon="mdi-message-alert-outline"
                                    class="new-data-alert"
                                >
                                <div class="new-data-alert-body ml-3">
                                    <h3 class="new-data-alert-title">Sobre el llenado del formulario:</h3>
                                    <p class="new-data-alert-text subtitle-1">• Para asegurar la calidad de los datos, los campos se completan automáticamente con mayúsculas.</p>
                                    <p class="new-data-alert-text subtitle-1"> • Los campos obligatorios están marcados con *</p>
                                </div>                              
                                </v-alert>
                </v-col>            
                <v-col cols=12>
                    <v-container class="context-box2" fluid>  
                        <v-row>   
                            <v-col cols=12>             
                                <p class="form-title">INICIATIVAS DE INVERSIÓN</p>          
                                <hr class="new-hr">      
                            </v-col>  
                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion !== 'SISS')">                                                                     
                                    <v-text-field        
                                    v-model="iniciativas_inversion.codigo_bip"  
                                    label="Código BIP*"                                     
                                    type="text"                                        
                                    maxlength="8" 
                                    hint="Ejemplo: 12345678"
                                    persistent-hint  
                                    class="label-fix-1"                                                                                                                                              
                                    outlined                                         
                                ></v-text-field>
                            </v-col>
                            <v-col sm="12" md="6" class="col-form-space" v-if="tipo_inv === 'a'">     
                                <v-text-field                                
                                    v-model="iniciativas_inversion.nombre_sistema_activo"  
                                    label="Nombre de sistema activo"  
                                    class="label-fix-3"
                                    disabled                                                           
                                    outlined          
                                ></v-text-field>
                            </v-col>   
                             <v-col sm="12" md="6" class="col-form-space" v-if="tipo_inv === 'p'">     
                                <v-text-field                                
                                    v-model="iniciativas_inversion.nombre_sistema_proyectado"  
                                    label="Nombre de sistema proyectado"  
                                    class="label-fix-3"
                                    disabled                                                           
                                    outlined          
                                ></v-text-field>
                            </v-col>   
                            <v-col sm="12" md="6" class="col-form-space" v-if="tipo_inv === 'a' && (cedeus_admin|| user && (user.institucion !== 'SISS'  && user.institucion !== 'SEREMI SALUD' && user.institucion !== 'DGA'))">
                                <v-select
                                    v-model="iniciativas_inversion.estado_inversion_activo"
                                    :items="items_estado"
                                    label="Estado activo"
                                    item-text="text"
                                    item-value="value"    
                                    class="label-fix-1"                                                                        
                                    outlined                                                                            
                                >
                                <template v-slot:item="{ item }">
                                    <div style="color: #000000!important;">{{ item.text }}</div>
                                </template>
                                </v-select>                                                                                                                                               
                            </v-col>     
                            <v-col sm="12" md="6" class="col-form-space" v-if="tipo_inv === 'p' && (cedeus_admin|| user && (user.institucion !== 'SISS'  && user.institucion !== 'SEREMI SALUD' && user.institucion !== 'DGA'))">
                                <v-select
                                    v-model="iniciativas_inversion.etapa_inversion_proyectado"
                                    :items="items_etapa"
                                    label="Etapa proyectada"
                                    item-text="text"
                                    item-value="value"    
                                    class="label-fix-2"                                                                                                            
                                    outlined                                                                            
                                >
                                <template v-slot:item="{ item }">
                                    <div style="color: #000000!important;">{{ item.text }}</div>
                                </template>
                                </v-select>                                                                                                                                               
                            </v-col>                           
                            <v-col sm="12" align="center" class="col-form-btn">
                                <v-btn  type="outlined" class="comp-btn-2" color="link" @click.prevent="clean">LIMPIAR</v-btn>
                                <v-btn  type="outlined" class="comp-btn-2" color="link" @click.prevent="goComponent(back_component)">CANCELAR</v-btn>
                                <v-btn v-if="!currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionInv(user.institucion,'i')" :loading="loader_section_inv" :disabled="!user || !validarFormulario()">CREAR INICIATIVA DE INVERSIÓN</v-btn>
                                <v-btn v-if="currentID"  class="comp-btn"  color="primary" @click.prevent="evalSectionInv(user.institucion,'u')" :loading="loader_section_inv">ACTUALIZAR INICIATIVA DE INVERSIÓN</v-btn>
                            </v-col>
                        </v-row>
                    </v-container>
                </v-col>
            </v-row>
            <!-- </transition> -->
            <!-- INSERTAR LOADING FORM AQUI-->
            <!-- <LoaderForm :loader_data="loader_data" /> -->
        </v-container>           
    </div>    
</template>
<script>
import LogoIcon from "@/assets/icons/logo_icon"
import LoaderForm from "@/components/loading-form"
export default { 
    components:{LogoIcon, LoaderForm},
    data(){
        return{
            user: null,
            accountUser:{
                username: '',
                profile: ''
            }, 
            currentSSR: (this.$store.state.component.ssr_code !== null)?this.$store.state.component.ssr_code:null,
            currentID: (this.$store.state.component.id !== null)?this.$store.state.component.id:null,
            currentProyect:(this.$store.state.component.id_proyect !== null)?this.$store.state.component.id_proyect:null,
            title_component: (this.$store.state.component.id === null)?"Nuevo componente":"Editar componente", 
            tipo_inv: (this.$store.state.component.ssr_option === 'p')?'p':'a',
            iniciativas_inversion:{
                codigo_id_ssr_activa: null,
                nombre_sistema_activo: null,
                estado_inversion_activo: null,
                codigo_id_ssr_proyectado: null,
                nombre_sistema_proyectado: null,
                etapa_inversion_proyectado: null,
                codigo_bip: null
            },
            id_inv: null,
            responseInv: null,
            loader_section_inv: false,     
            items_estado:[
                { text: 'MEJORAMIENTO', value: 'MEJORAMIENTO' },
                { text: 'SIN INVERSION', value: 'SIN INVERSION' }
            ],  
             items_etapa:[
                {text: 'EN DISEÑO', value: 'EN DISEÑO'},
                {text: 'EN EJECUCION', value: 'EN EJECUCION'}               
            ],
             breadcrumbs_items: [
                { text: 'SSR', component: 'OptVer', disabled: false },  
                { text: 'Nuevo componente', component: 'ListadoComps', disabled: false },  
                { text: 'Iniciativas de inversión', component: 'FormInv', disabled: true },             
            ],  
            cedeus_admin: false,
            loader_data: null, 
            back_component: (this.$store.state.component.ssr_option === 'p')?'ListadoProyInvs':'ListadoComps'  
       
        }
    },
    async mounted(){
        console.log('COMPONENTE INICIATIVAS DE INVERSION')
        // console.log(this.tipo_inv)
        // console.log('ssr: '+this.currentSSR)
        // console.log('proyect ID: '+this.currentProyect)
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
        
        //Corregir breadcumbs
        this.breadcrumbs_items[0].text = this.currentSSR;  
        this.breadcrumbs_items[1].component = (this.$store.state.component.ssr_option === 'p')?'ListadoProyInvs':'ListadoComps'; 
          
        if(this.currentSSR && this.currentID){  

            this.breadcrumbs_items[2].text = 'Editar componente: Iniciativas Inv'; 
            
            if(this.$store.state.component.tab_actived && (this.$store.state.component.tab_actived === 'inv_a-edit' || this.$store.state.component.tab_actived === 'inv_p-edit')){
                this.breadcrumbs_items = [];
                this.breadcrumbs_items.push(                    
                    { text: this.currentSSR, component: 'OptVer', disabled: false }, 
                    { text: 'Editar componente: Iniciativas Inv', component: 'FormInv', disabled: true }
                )
               this.back_component = 'OptVer';
            }
                                      
            this.loadInv();           
        }
        else{
            this.loadtDatosHeredados();
        }
    },
    methods:{           
         goComponent(val){ 
                   
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null); 
            this.$store.commit("component/putStatusData", null); 
            this.$store.commit("component/putID", null); 
            this.$store.commit("component/putSSRoption", null); 

            if(val === 'OptVer'){
                if(this.$store.state.component.tab_actived === 'inv_a-edit'){
                     this.$store.commit("component/putSSRoption", 'i'); 
                }
                else{
                     this.$store.commit("component/putSSRoption", 'p'); 
                     this.$store.commit("component/putIDProyect", this.currentProyect); 
                }
               
            }

            if(val === 'ListadoProyInvs'){   
                this.$store.commit("component/putSSRoption", 'p'); 
                this.$store.commit("component/putTipoInv", 'p')
                this.$store.commit("component/putIDProyect",this.currentProyect)                       
            }

            this.$store.commit("component/putSSRcode", this.currentSSR);             
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val)           
           
        },       
        convertUpperInv(propiedad){            
            let inputValue = this.iniciativas_inversion[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.iniciativas_inversion[propiedad] = inputValue;
        },  
        clean(){
            this.iniciativas_inversion.codigo_bip = null;
            this.iniciativas_inversion.estado_inversion_activo = null; 
            this.iniciativas_inversion.etapa_inversion_proyectado = null;           
        },
        validarFormulario(){
            return this.iniciativas_inversion.codigo_bip;           
        }, 
        async loadtDatosHeredados(){
            this.loader_data = true;
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            let model = (this.tipo_inv === 'a')?'identificacion/':'proyecto/';
            let pk_code = (this.tipo_inv === 'a')?this.currentSSR:this.currentProyect;
            if (this.$auth.loggedIn !== null) {
                   let respTable =  await this.$axios.get(model + pk_code + '/', header)
                   this.loader_data = false;

                    if(respTable.status === 200){
                        if(this.tipo_inv === 'a'){
                            this.iniciativas_inversion.nombre_sistema_activo = respTable.data.nombre_sistema;
                        }
                        else if(this.tipo_inv === 'p'){
                            this.iniciativas_inversion.nombre_sistema_proyectado = respTable.data.nombre_sistema;
                            // this.iniciativas_inversion.etapa_inversion_proyectado = respTable.data.etapa;
                        }
                    }
                }
        },            
        async loadInv(){ 
            this.loader_data = true;           
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("inversion/" + this.currentID + '/', header)
                    .then((response) => {      
                            var resp_inv = response.data;                     
                            this.id_inv = resp_inv.id;
                            this.iniciativas_inversion.codigo_bip = resp_inv.codigo_bip;       
                            this.iniciativas_inversion.codigo_id_ssr_activa = resp_inv.codigo_id_ssr_activa;      
                            this.iniciativas_inversion.nombre_sistema_activo = resp_inv.nombre_sistema_activo;      
                            this.iniciativas_inversion.estado_inversion_activo = resp_inv.estado_inversion_activo;      
                            this.iniciativas_inversion.codigo_id_ssr_proyectado = resp_inv.codigo_id_ssr_proyectado;      
                            this.iniciativas_inversion.nombre_sistema_proyectado = resp_inv.nombre_sistema_proyectado;      
                            this.iniciativas_inversion.etapa_inversion_proyectado = resp_inv.etapa_inversion_proyectado;   
                            
                            this.loader_data = false;
                    })
                    .catch(error => {
                        console.log('error Iniciativas de Inversion')
                        this.loader_data = false;
                    })      
                }
        },
        async evalSectionInv(institucion, opt){           
            var validationError = []; 
            this.loader_section_inv = true;

            switch(institucion){               
                case 'GORE':                              
                case 'SUBSSR':                 
                default:
                    if(!this.iniciativas_inversion.codigo_bip){validationError.push('Código BIP requerido');}  
                    else if(this.iniciativas_inversion.codigo_bip.length < 8){validationError.push('El Código BIP debe tener 8 dígitos');}  
                    break;
            }             
                          
            if(opt === 'i'){   
                var id_new_ssr = this.currentSSR;
                this.saveSectionInv(id_new_ssr,validationError);
            }
            else{ 
                this.editSectionInv(validationError);                    
            }            
        }, 
        async saveSectionInv(id_new_ssr, v_errores){
            var validationError = v_errores;

            let formData = new FormData();  
            formData.append('codigo_bip', this.iniciativas_inversion.codigo_bip)                               

            if(this.tipo_inv === 'a'){
                this.iniciativas_inversion.codigo_id_ssr_activa = id_new_ssr;
                formData.append('nombre_sistema_activo', this.iniciativas_inversion.nombre_sistema_activo)
                formData.append('codigo_id_ssr_activa', this.iniciativas_inversion.codigo_id_ssr_activa)
                formData.append('estado_inversion_activo',this.iniciativas_inversion.estado_inversion_activo)
            }
            else if(this.tipo_inv === 'p'){
                this.iniciativas_inversion.codigo_id_ssr_proyectado = id_new_ssr;
                formData.append('nombre_sistema_proyectado', this.iniciativas_inversion.nombre_sistema_proyectado)
                formData.append('codigo_id_ssr_proyectado', this.iniciativas_inversion.codigo_id_ssr_proyectado)
                formData.append('etapa_inversion_proyectado', this.iniciativas_inversion.etapa_inversion_proyectado)
            }
         
            this.messageError =  ""; 
          
            if(validationError.length === 0){                      
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }
                          
                let respSaveINV = await this.$axios.post('inversion/',formData, header)
                if(respSaveINV.status === 200 || respSaveINV.status === 201){ 

                    //actualizar geometria de proyecto o identificacion
                    let pk_p = '';
                    let inv_dato = '';

                    if(this.tipo_inv === 'a'){
                        pk_p = this.currentSSR;
                        inv_dato = 'iden_geom';
                    }
                    else if(this.tipo_inv === 'p'){
                        pk_p = this.currentProyect;
                        inv_dato = 'proy_geom';
                    }
                    
                    let respInvGeom = await this.$axios.get('updateInvData/?pk='+ respSaveINV.data.id + '&pk_p='+ pk_p + '&tabla_origen=iniciativas_inversion' + '&dato=' + inv_dato)                    
                    
                    if(respInvGeom.data.status === 'success'){
                        this.loader_section_inv = false;
                        this.goComponent(this.back_component);  
                    }
                    else{
                        this.loader_section_inv = false;
                        this.$toast.error(respInvGeom.data.message)
                    }                    
                }
                else{                   
                    this.loader_section_inv = false;
                    this.$toast.error('Ha ocurrido un error al guardar la Iniciativa de inversión')
                }
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                } 
                this.loader_section_inv = false;
                this.$toast.error(this.messageError)              
            } 
        },
        async editSectionInv(v_errores){
            // console.log('editSectionInv')
            // console.log('this.tipo_inv: '+this.tipo_inv)
            // console.log('currentID: '+this.currentID)
            var validationError = [];
            this.messageError =  ""; 

            let formData = new FormData(); 
            
           
            if(validationError.length === 0){    
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }      
               try{
                    if(this.currentID){                          
                        formData.append('codigo_bip', this.iniciativas_inversion.codigo_bip)                               

                        if(this.tipo_inv === 'a'){
                            formData.append('nombre_sistema_activo', this.iniciativas_inversion.nombre_sistema_activo)
                            formData.append('codigo_id_ssr_activa', this.iniciativas_inversion.codigo_id_ssr_activa)
                            formData.append('estado_inversion_activo',this.iniciativas_inversion.estado_inversion_activo)
                        }
                        else if(this.tipo_inv === 'p'){                           
                            formData.append('nombre_sistema_proyectado', this.iniciativas_inversion.nombre_sistema_proyectado)
                            formData.append('codigo_id_ssr_proyectado', this.iniciativas_inversion.codigo_id_ssr_proyectado)
                            formData.append('etapa_inversion_proyectado', this.iniciativas_inversion.etapa_inversion_proyectado)
                        } 
                        
                        let respEditINV = await this.$axios.put('inversion/'+this.id_inv+'/',formData, header)
                        if(respEditINV.status === 200){  
                            
                            //actualizar geometria de proyecto o identificacion
                            let pk_p = '';
                            let inv_dato = '';

                            if(this.tipo_inv === 'a'){
                                pk_p = this.currentSSR;
                                inv_dato = 'iden_geom';
                            }
                            else if(this.tipo_inv === 'p'){
                                pk_p = this.currentProyect;
                                inv_dato = 'proy_geom';
                            }
                            
                            let respInvGeom = await this.$axios.get('updateInvData/?pk='+ this.id_inv + '&pk_p='+ pk_p + '&tabla_origen=iniciativas_inversion' + '&dato=' + inv_dato)                    
                            
                            if(respInvGeom.data.status === 'success'){
                                this.loader_section_inv = false;
                                this.goComponent(this.back_component);  
                            }
                            else{
                                this.loader_section_inv = false;
                                this.$toast.error(respInvGeom.data.message);                                
                            }
                            
                                                     
                        }
                        else{                           
                            this.loader_section_inv = false;                            
                            this.$toast.error('Ha ocurrido un error al actualizar la Iniciativa de inversion')
                        }
                    }
                    else{
                        this.saveSectionInv(this.currentSSR,v_errores);
                    }
                }
                catch(error){                   
                    this.loader_section_inv = false;                     
                    console.log(error)                              
                    this.$toast.error('Ha ocurrido un error al actualizar la Iniciativa de inversión')
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }  
                this.loader_section_inv = false;
                this.$toast.error(this.messageError)  
             } 
        }        
    }   
}
</script>
<style lang="scss" scoped>

.new-data-box{
    margin-top: 2rem!important;
    padding: 0rem 3.5rem 0rem; 
}
.new-data-alert{
    padding: 1rem 1.5rem!important;
}
.new-data-alert-body{
    margin-left: 2rem!important;
}
.new-data-alert-title{    
    font-family: "Libre Franklin";
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: left;
    text-transform: uppercase;
}
.new-data-alert-text{
    font-family: "Libre Franklin";
    font-size: 14px;
    font-weight: 400;
    line-height: 22px;
    letter-spacing: 1px;
    text-align: left;
}
.form-title{
    font-family: "Libre Franklin";
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: left;
    text-transform: uppercase;
    
}
.new-hr{
    background-color: #D5D5D5;
    border: 1px solid transparent !important;
    margin: 1rem auto 2rem auto;
}

.comp-btn{
    border: 1px solid $darkBlue!important;;
    background: linear-gradient(0deg, $darkBlue, $darkBlue),
    linear-gradient(0deg, $lightGrey, $lightGrey);
    text-transform: uppercase;
}
.comp-btn-2{
    color: $darkBlue;
}

.label-fix-1::v-deep .v-label--active{
   transform: translateX(-22%) translateY(-24px) scale(0.75);
}

.label-fix-2::v-deep .v-label--active{
    transform: translateX(-19%) translateY(-24px) scale(0.75);
}

.label-fix-3::v-deep .v-label--active{
    transform: translateX(-17%) translateY(-24px) scale(0.75);
}


</style>