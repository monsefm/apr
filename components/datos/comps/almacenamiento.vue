<template>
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
        <!-- <transition name="slide-fade" :duration="1000" > loader_data  -->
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
                            <p class="form-title">ALMACENAMIENTO</p>          
                            <hr class="new-hr">      
                        </v-col>  
                    </v-row>
                    <v-row>
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-select
                                v-model="almacenamiento.tipo_estanque"
                                :items="items_tipo_estanque"
                                label="Tipo estanque*"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                                <v-select
                                v-model="almacenamiento.material_estanque"
                                :items="items_material_estanque"
                                label="Material estanque"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-text-field                                
                                v-model="almacenamiento.altura_mtrs"  
                                label="Altura sobre el terreno del estanque (msnm)"  
                                class="label-fix-3"                  
                                outlined          
                            ></v-text-field>                                                                        
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-text-field                                
                                v-model="almacenamiento.volumen_m3"  
                                label="Volumen del estanque (M³)"    
                                class="label-fix-4"                   
                                outlined          
                            ></v-text-field>                                                                        
                        </v-col>         
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-text-field                                
                                v-model="almacenamiento.cota_estanque_msnm"  
                                label="Cota del estanque (msnm)"    
                                class="label-fix-4"                                                        
                                outlined          
                            ></v-text-field>                                                                        
                        </v-col>    
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-label>¿Tiene presurizadora?</v-label>
                            <v-radio-group v-model="almacenamiento.presurizadora" row>
                                <v-radio label="Si" value="SI"></v-radio>
                                <v-radio label="No" value="NO"></v-radio>
                            </v-radio-group>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                                <v-text-field                                
                                    v-model="almacenamiento.propiedad_terreno"  
                                    label="Propiedad del terreno"   
                                    @input="convertUpperAlm('propiedad_terreno')"
                                    class="label-fix-2"                                                          
                                    outlined          
                                ></v-text-field>
                        </v-col>                                                                      
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">                                   
                            <v-file-input                                                                            
                                v-model="file_geometria_alm"                                      
                                label="Geometría*" 
                                append-icon="mdi-paperclip-plus"  
                                :accept="acceptedFormats"    
                                :hint="hint"
                                persistent-hint    
                                class="label-fix-1"  
                                outlined                          
                            ></v-file-input>  
                            <div class="proyect-file-div" v-if="currentID && almacenamiento.geometria_almacenamiento">
                                <span  :style="{'display': (currentID && almacenamiento.geometria_almacenamiento)?'block!important':'none!important'}">{{(almacenamiento.geometria_almacenamiento)?'Geometría ingresada':''}}</span>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on, attrs }">
                                        <v-icon
                                            class="mr-2 geom-icon-delete"
                                            color="#ff5252"                                       
                                            v-bind="attrs"
                                            v-on="on"                        
                                        @click="eliminarGeom"
                                        >
                                        mdi-delete
                                        </v-icon>
                                    </template>
                                    <span>Eliminar Geometria</span>
                                </v-tooltip>                                                                     
                            </div> 
                        </v-col>                          
                    
                    </v-row>                                                   
                    <v-row> 
                        <v-col sm="12" align="center" class="col-form-btn">
                            <v-btn  type="outlined" class="comp-btn-2" color="link" @click.prevent="clean(user.institucion)">LIMPIAR</v-btn>
                            <v-btn  type="outlined" class="comp-btn-2" color="link" @click.prevent="goComponent(back_component)">CANCELAR</v-btn>
                            <v-btn v-if="!currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionAlm(user.institucion,'i')" :loading="loader_section_alm" :disabled="!user || !validarFormulario(user.institucion)" >CREAR INFRAESTRUCTURA</v-btn>
                            <v-btn v-if="currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionAlm(user.institucion,'u')" :loading="loader_section_alm">ACTUALIZAR INFRAESTRUCTURA</v-btn>                            
                        </v-col>                    
                    </v-row> 
                </v-container>
            </v-col>
        </v-row> 
        <!-- </transition> -->
        <!-- INSERTAR LOADING FORM AQUI-->
        <!-- <LoaderForm :loader_data="loader_data" /> -->
    </v-container>  
</template>

<script>
import LogoIcon from "@/assets/icons/logo_icon"
import LoaderForm from "@/components/loading-form"
export default { 
    components: {LogoIcon, LoaderForm},  
    data(){
        return{
            user: null,
            accountUser:{
                username: '',
                profile: ''
            }, 
            currentSSR: (this.$store.state.component.ssr_code !== null)?this.$store.state.component.ssr_code:null,
            currentID: (this.$store.state.component.id !== null)?this.$store.state.component.id:null, 
            title_component: (this.$store.state.component.id === null)?"Nuevo componente":"Editar componente", 
            almacenamiento:{
                codigo_id_ssr_almac: null, 
                tipo_estanque: null,
                material_estanque: null,
                altura_mtrs: null,
                volumen_m3: null,                
                presurizadora: null,
                infraestructura_almacenamiento: 'ESTANQUE',
                propiedad_terreno: null,
                geometria_almacenamiento: null
            },
            file_geometria_alm:null,
            id_alm: null,
            messageError: null,  
            geometria_almacenamiento_old: null,         
            loader_section_alm: false,
            items_tipo_estanque: [
                { text: 'ELEVADO', value: 'ELEVADO' },
                { text: 'SEMIENTERRADO', value: 'SEMIENTERRADO' }
            ],
            items_material_estanque: [
                { text: 'AUSTRALIANO', value: 'AUSTRALIANO' },
                { text: 'HORMIGON', value: 'HORMIGON' },
                { text: 'METALICO', value: 'METALICO' },
                { text: 'PLASTICO', value: 'PLASTICO' }
            ],
             breadcrumbs_items: [
                { text: 'SSR', component: 'OptVer', disabled: false },  
                { text: 'Nuevo componente', component: 'ListadoComps', disabled: false },  
                { text: 'Almacenamiento', component: 'FormAlmacenamiento', disabled: true },        
            ],              
            hint: "Sólo admite formatos .gpx, .kml y .zip (que comprime un shapefile)",
            acceptedFormats: ".zip,.kml,.gpx",           
            loader_data: null,  
            cedeus_admin: false,
            back_component: 'ListadoComps',  
        }
    },
    mounted(){
        console.log('COMPONENTE ALMACENAMIENTO')   
        // console.log('currentSSR: '+this.currentSSR);
        // console.log('currentID: '+this.currentID);
        // console.log('this.$store.state.component.ssr_option: '+this.$store.state.component.ssr_option);
        // console.log('this.$store.state.component.tab_actived: '+this.$store.state.component.tab_actived);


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
      
        if(this.currentSSR && this.currentID){  
            this.breadcrumbs_items[2].text = 'Editar componente: Captación'; 

             if(this.$store.state.component.tab_actived && this.$store.state.component.tab_actived === 'infra-edit'){
                this.breadcrumbs_items = [];
                this.breadcrumbs_items.push(                    
                    { text: this.currentSSR, component: 'OptVer', disabled: false }, 
                    { text: 'Editar componente: Almacenamiento', component: 'FormAlmacenamiento', disabled: true }
                )
               this.back_component = 'OptVer';
            }     
                         
            this.loadAlm();           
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
                this.$store.commit("component/putSSRoption", 'i'); 
            }

            this.$store.commit("component/putSSRcode", this.currentSSR);             
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val)           
           
        },         
        convertUpperAlm(propiedad){            
            let inputValue = this.almacenamiento[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.almacenamiento[propiedad] = inputValue;
        },        
        clean(institucion){
             switch(institucion){
                case 'GORE':
                    this.file_geometria_alm = null;
                    break;                
                case 'SUBSSR':
                    this.almacenamiento.tipo_estanque = null;
                    this.almacenamiento.propiedad_terreno = null;
                    this.file_geometria_alm = null;
                    break;  
                default:             
                    this.almacenamiento.tipo_estanque = null;
                    this.almacenamiento.material_estanque = null;
                    this.almacenamiento.altura_mtrs = null;
                    this.almacenamiento.volumen_m3 = null;                                   
                    this.almacenamiento.cota_estanque_msnm = null;
                    this.almacenamiento.presurizadora = null;
                    this.almacenamiento.propiedad_terreno = null;
                    this.almacenamiento.geometria_almacenamiento = null;
                    this.file_geometria_alm = null;            
                    break;
            }
        },
        validarFormulario(institucion){
            switch(institucion){
                case 'GORE':
                    return this.file_geometria_alm;
                    break;                
                case 'SUBSSR':
                    return this.almacenamiento.tipo_estanque && this.file_geometria_alm;
                    break;  
                default:             
                    return  this.almacenamiento.tipo_estanque;
            }
        },   
        eliminarGeom(){
            this.almacenamiento.geometria_almacenamiento = null;
        },              
        async loadAlm(){  
            this.loader_data = true;          
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("almacenamiento/" + this.currentID + "/", header)
                    .then((response) => {                              
                            var resp_alm = response.data;                            
                            this.id_alm = resp_alm.id;                                                                       
                            this.almacenamiento.codigo_id_ssr_almac = resp_alm.codigo_id_ssr_almac;                           
                            this.almacenamiento.tipo_estanque = resp_alm.tipo_estanque; 
                            this.almacenamiento.material_estanque = resp_alm.material_estanque; 
                            this.almacenamiento.altura_mtrs = resp_alm.altura_mtrs; 
                            this.almacenamiento.volumen_m3 = resp_alm.volumen_m3;                            
                            this.almacenamiento.cota_estanque_msnm = resp_alm.cota_estanque_msnm; 
                            this.almacenamiento.presurizadora = resp_alm.presurizadora; 
                            this.almacenamiento.infraestructura_almacenamiento = resp_alm.infraestructura_almacenamiento
                            this.almacenamiento.geometria_almacenamiento = resp_alm.geometria_almacenamiento;    
                            this.almacenamiento.propiedad_terreno = resp_alm.propiedad_terreno;
                            this.geometria_almacenamiento_old = resp_alm.geometria_almacenamiento;     
                            
                            this.loader_data = false;
                    })
                    .catch(error => {
                        console.log('error Almacenamiento')
                        this.loader_data = false;
                    })      
                }
        },
        async evalSectionAlm(institucion, opt){            
            var validationError = [];           
            this.loader_section_alm = true;

            switch(institucion){               
                case 'GORE':
                    if(!this.file_geometria_alm){validationError.push('Geometría almacenamiento requerida');}               
                    break;               
                case 'SUBSSR':  
                    if(!this.almacenamiento.tipo_estanque){validationError.push('Tipo estanque requerido');}               
                default:
                    if(!this.almacenamiento.tipo_estanque){validationError.push('Tipo estanque requerido');}                   
                    if(!this.file_geometria_alm){validationError.push('Geometría almacenamiento requerida');}
                    break;
            }         
                          
            if(opt === 'i'){   
                var id_new_ssr = this.currentSSR;
                this.saveSectionAlm(id_new_ssr,validationError);                
            }
            else{ 
                this.editSectionAlm(validationError);                    
            }            
        }, 
        async saveSectionAlm(id_new_ssr, v_errores){
            var validationError = v_errores;
            this.almacenamiento.codigo_id_ssr_almac = id_new_ssr;
            this.messageError =  ""; 
            
            if(validationError.length === 0){                      
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }
                
                let respSaveALM = await this.$axios.post('almacenamiento/',this.almacenamiento, header)
                if(respSaveALM.status === 200 || respSaveALM.status === 201){                                
                    if(this.file_geometria_alm){
                        let new_ssr = this.almacenamiento.codigo_id_ssr_almac;
                        let api_req = '';
                        let filename_alm = (this.file_geometria_alm.name).toLowerCase();                           

                        if(filename_alm.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                        else if(filename_alm.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; } 
                        else if(filename_alm.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; } 
                        
                        let formData = new FormData();  
                        formData.append('id', new_ssr)  
                        formData.append('geometria_ssr', this.file_geometria_alm);  
                        formData.append('model', 'almacenamiento');   
                        
                        let respGeomALM = await this.$axios.post(api_req, formData, header)
                        if(respGeomALM.data.status === 'success'){                           
                            this.loader_section_alm = false;
                            this.goComponent(this.back_component);                                  
                        }
                        else{                            
                            this.loader_section_alm = false;
                            this.$toast.error('Ha ocurrido un error al guardar la geometría de Infraestructura de Almacenamiento')                           
                        }
                       
                    }  
                    else{
                        this.loader_section_alm = false;
                        this.goComponent(this.back_component);                         
                    } 
                }
                else{                    
                    this.loader_section_alm = false;
                    this.$toast.error('Ha ocurrido un error al guardar Infraestructura de Almacenamiento')                  
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                              
                
                this.loader_section_alm = false;
                this.$toast.error(this.messageError)
            } 
        },
        async editSectionAlm(v_errores){
            var validationError = [];
            this.messageError =  "";            
           
            if(validationError.length === 0){    
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }      
               try{
                    if(this.currentID){ 
                        if(this.almacenamiento.geometria_almacenamiento === this.geometria_almacenamiento_old){
                            delete this.almacenamiento['geometria_almacenamiento']
                        } 
                        let respEditALM = await this.$axios.put('almacenamiento/'+this.id_alm+'/',this.almacenamiento, header)
                        if(respEditALM.status === 200){
                            if(this.file_geometria_alm){  
                                let api_req = '';
                                let filename_alm = (this.file_geometria_alm.name).toLowerCase();                           

                                if(filename_alm.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                                else if(filename_alm.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; } 
                                else if(filename_alm.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; } 
                                
                                let formData = new FormData();  
                                formData.append('id', this.currentSSR)  
                                formData.append('geometria_ssr', this.file_geometria_alm);  
                                formData.append('model', 'almacenamiento');

                                let respGeomALM = await this.$axios.post(api_req, formData, header)
                                if(respGeomALM.data.status === 'success'){                                   
                                    this.loader_section_alm = false;
                                    this.goComponent(this.back_component);   
                                }
                                else{                                   
                                    this.loader_section_alm = false;
                                    this.$toast.error('Ha ocurrido un error al actualizar la geometría de la Infraestructura de Almacenamiento');                                                                      
                                }                                                            
                            }
                            else{                               
                                this.loader_section_alm = false;
                                this.goComponent(this.back_component);
                            }
                        }
                        else{                           
                            this.loader_section_alm = false;
                            this.$toast.error('Ha ocurrido un error al actualizar la Infraestructura de Almacenamiento') 
                        }
                    }
                    else{
                        this.saveSectionAlm(this.currentSSR,v_errores);
                    }
                }
                catch(error){                  
                    this.loader_section_alm = false;                                  
                    this.$toast.error('Ha ocurrido un error al actualizar la Infraestructura de  Almacenamiento')
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                               
                
                this.loader_section_alm = false;
                this.$toast.error(this.messageError)
            } 
        }, 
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
    transform: translateX(-15%) translateY(-24px) scale(0.75);
}

.label-fix-4::v-deep .v-label--active{
    transform: translateX(-17%) translateY(-24px) scale(0.75);
}
</style>
