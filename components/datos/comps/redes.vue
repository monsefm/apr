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
        <!-- <transition name="slide-fade" :duration="1000" > loader_data === false -->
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
                            <p class="form-title">REDES</p>          
                            <hr class="new-hr">      
                        </v-col>  
                    </v-row>
                    <v-row>
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-select
                                v-model="redes.tipo_red"
                                :items="items_tipo_red"
                                label="Tipo de distribución*"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-text-field                                
                                v-model="redes.material_red"  
                                @input="convertUpperRed('material_red')" 
                                label="Material de la red"       
                                class="label-fix-1"                                                     
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-text-field                                
                                v-model="redes.diametro_mm"  
                                @input="convertUpperRed('diametro_mm')" 
                                label="Diámetro mínimo de la red (milímetros)" 
                                class="label-fix-3"                                                           
                                outlined          
                            ></v-text-field>
                        </v-col>                                                            
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                            <v-text-field                                
                                v-model="redes.longitud_mtrs"  
                                label="Longitud de red (metros)"   
                                class="label-fix-2"                                                         
                                outlined          
                            ></v-text-field>
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR')">
                                <v-text-field                                
                                    v-model="redes.propiedad_terreno"  
                                    label="Propiedad del terreno"   
                                    @input="convertUpperRed('propiedad_terreno')"
                                    class="label-fix-2"                                                          
                                    outlined          
                                ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">                                   
                            <v-file-input                                                                            
                                v-model="file_geometria_red"                                      
                                label="Geometría*"    
                                append-icon="mdi-paperclip-plus"  
                                :accept="acceptedFormats"    
                                :hint="hint"
                                persistent-hint    
                                class="label-fix-1"  
                                outlined                           
                            ></v-file-input>  
                            <div class="proyect-file-div" v-if="currentID && redes.geometria_red">
                                <span  :style="{'display': (currentID && redes.geometria_red)?'block!important':'none!important'}">{{(redes.geometria_red)?'Geometría ingresada':''}}</span>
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
                            <v-btn v-if="!currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionRed(user.institucion,'i')" :loading="loader_section_red" :disabled="!user || !validarFormulario(user.institucion)" >CREAR INFRAESTRUCTURA</v-btn>
                            <v-btn v-if="currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionRed(user.institucion,'u')" :loading="loader_section_red">ACTUALIZAR INFRAESTRUCTURA</v-btn>                            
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
            redes: {
                codigo_id_ssr_red: null,
                tipo_red: null,
                material_red: null,
                diametro_mm: null,              
                longitud_mtrs: null,
                propiedad_terreno: null,
                geometria_red: null 
            },
            file_geometria_red:null,
            id_red: null,
            messageError: null,  
            geometria_red_old: null,         
            loader_section_red: false,
            items_tipo_red: [
                { text: 'ADUCCION', value: 'ADUCCION' },
                { text: 'DISTRIBUCION', value: 'DISTRIBUCION' },
                { text: 'IMPULSION', value: 'IMPULSION' }
            ],  
             breadcrumbs_items: [
                { text: 'SSR', component: 'OptVer', disabled: false },  
                { text: 'Nuevo componente', component: 'ListadoComps', disabled: false },  
                { text: 'Redes', component: 'FormRedes', disabled: true },        
            ],                          
            hint: "Sólo admite formatos .gpx, .kml y .zip (que comprime un shapefile)",
            acceptedFormats: ".zip,.kml,.gpx",           
            loader_data: null, 
            cedeus_admin: false,
            back_component: 'ListadoComps'        
        }
    },
    mounted(){
        console.log('COMPONENTE REDES')   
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
            if(this.$store.state.component.tab_actived && this.$store.state.component.tab_actived === 'infra-edit'){
                this.breadcrumbs_items = [];
                this.breadcrumbs_items.push(                    
                    { text: this.currentSSR, component: 'OptVer', disabled: false }, 
                    { text: 'Editar componente: Redes', component: 'FormRedes', disabled: true }
                )
               this.back_component = 'OptVer';
            }

            this.loadRed();           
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
        convertUpperRed(propiedad){            
            let inputValue = this.redes[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.redes[propiedad] = inputValue;
        },       
        clean(institucion){
             switch(institucion){
                case 'GORE':
                    this.file_geometria_red = null;
                    break;               
                case 'SUBSSR':
                    this.redes.tipo_red = null;
                    this.redes.propiedad_terreno = null;
                    this.file_geometria_red = null;
                    break; 
                default:
                    this.redes.tipo_red = null;
                    this.redes.material_red = null;
                    this.redes.diametro_mm = null;                   
                    this.redes.longitud_mtrs = null; 
                    this.redes.propiedad_terreno = null;                   
                    this.file_geometria_red = null;
                    break;
            }
        },
        validarFormulario(institucion){
            switch(institucion){
                case 'GORE':
                    return this.file_geometria_red;
                    break;               
                case 'SUBSSR':
                    return this.redes.tipo_red && this.file_geometria_red;
                    break; 
                default:
                   return  this.redes.tipo_red;
                    break;
            }
        },    
        eliminarGeom(){
            this.redes.geometria_red = null;
        },              
        async loadRed(){ 
            this.loader_data = true;           
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("redes/" + this.currentID + "/", header)
                    .then((response) => {                              
                            var resp_red = response.data;                            
                            this.id_red = resp_red.id;                                                                       
                            this.redes.codigo_id_ssr_red = resp_red.codigo_id_ssr_red;
                            this.redes.tipo_red = resp_red.tipo_red; 
                            this.redes.material_red = resp_red.material_red; 
                            this.redes.diametro_mm = resp_red.diametro_mm;                        
                            this.redes.longitud_mtrs = resp_red.longitud_mtrs;                                                        
                            this.redes.geometria_red  = resp_red.geometria_red; 
                            this.redes.propiedad_terreno = resp_red.propiedad_terreno;
                            this.geometria_red_old = resp_red.geometria_red;     
                            this.loader_data = false;                     
                    })
                    .catch(error => {
                        console.log('error Redes')
                        this.loader_data = false;
                    })      
                }
        },
        async evalSectionRed(institucion, opt){            
            var validationError = [];           
            this.loader_section_red = true;

            switch(institucion){               
                case 'GORE':
                        if(!this.file_geometria_red){validationError.push('Geometría red requerida');}             
                        break;               
                case 'SUBSSR': 
                default:
                    if(!this.redes.tipo_red){validationError.push('Tipo de distribución requerida');}
                    break;
            }         
                          
            if(opt === 'i'){   
                var id_new_ssr = this.currentSSR;
                this.saveSectionRed(id_new_ssr,validationError);                
            }
            else{ 
                this.editSectionRed(validationError);                    
            }            
        }, 
        async saveSectionRed(id_new_ssr, v_errores){
            var validationError = v_errores;
            this.redes.codigo_id_ssr_red = id_new_ssr;
            this.messageError =  ""; 
            
            if(validationError.length === 0){                      
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }
                
                let respSaveRED = await this.$axios.post('redes/',this.redes, header)
                if(respSaveRED.status === 200 || respSaveRED.status === 201){                                
                    if(this.file_geometria_red){
                        let new_ssr = this.redes.codigo_id_ssr_red;
                        let api_req = '';
                        let filename_red = (this.file_geometria_red.name).toLowerCase();

                        if(filename_red.indexOf('.kml') !== -1){ api_req = 'saveRedGeomKML/'; }
                        else if(filename_red.indexOf('.gpx') !== -1){ api_req = 'saveRedGeomGPX/'; }
                        else if(filename_red.indexOf('.zip') !== -1){ api_req = 'saveRedGeomZIP/'; } 
                        
                        let formData = new FormData();  
                        formData.append('id', new_ssr)  
                        formData.append('geometria_ssr', this.file_geometria_red);                          
                        
                        let respGeomRED = await this.$axios.post(api_req, formData, header)                        
                        if(respGeomRED.data.status === 'success'){                           
                            this.loader_section_red = false;                            
                            this.goComponent(this.back_component);                                  
                        }
                        else{                            
                            this.loader_section_red = false;
                            this.$toast.error('Ha ocurrido un error al guardar la geometría de Infraestructura de Redes')                           
                        }
                       
                    }  
                    else{
                        this.loader_section_red = false;
                        this.goComponent(this.back_component);                         
                    } 
                }
                else{                    
                    this.loader_section_red = false;
                    this.$toast.error('Ha ocurrido un error al guardar Infraestructura de Redes')                  
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                              
                
                this.loader_section_red = false;
                this.$toast.error(this.messageError)
            } 
        },
        async editSectionRed(v_errores){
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
                        if(this.geometria_red_old === this.redes.geometria_red){
                            delete this.redes['geometria_red']
                        }  
                        let respEditRED = await this.$axios.put('redes/'+this.id_red+'/',this.redes, header)
                        if(respEditRED.status === 200){
                            if(this.file_geometria_red){  
                                let api_req = '';
                                let filename_red = (this.file_geometria_red.name).toLowerCase();
                                if(filename_red.indexOf('.kml') !== -1){ api_req = 'saveRedGeomKML/'; }
                                else if(filename_red.indexOf('.gpx') !== -1){ api_req = 'saveRedGeomGPX/'; }
                                else if(filename_red.indexOf('.zip') !== -1){ api_req = 'saveRedGeomZIP/'; } 
                                
                                let formData = new FormData();  
                                formData.append('id', this.currentSSR)  
                                formData.append('geometria_ssr', this.file_geometria_red);                                 

                                let respGeomRED = await this.$axios.post(api_req, formData, header)
                                if(respGeomRED.data.status === 'success'){                                   
                                    this.loader_section_red = false;                                    
                                    this.goComponent(this.back_component);   
                                }
                                else{                                   
                                    this.loader_section_red = false;
                                    this.$toast.error('Ha ocurrido un error al actualizar la geometría de la Infraestructura de Redes');                                                                      
                                }                                                            
                            }
                            else{                               
                                this.loader_section_red = false;
                                this.goComponent(this.back_component);
                            }
                        }
                        else{                           
                            this.loader_section_red = false;
                            this.$toast.error('Ha ocurrido un error al actualizar la Infraestructura de Redes') 
                        }
                    }
                    else{
                        this.saveSectionRed(this.currentSSR,v_errores);
                    }
                }
                catch(error){ 
                    console.error(error);                 
                    this.loader_section_red = false;                                  
                    this.$toast.error('Ha ocurrido un error al actualizar la Infraestructura de Redes')
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                               
                
                this.loader_section_red = false;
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
   transform: translateX(-20%) translateY(-24px) scale(0.75);
}

.label-fix-2::v-deep .v-label--active{
    transform: translateX(-17%) translateY(-24px) scale(0.75);
}

.label-fix-3::v-deep .v-label--active{
    transform: translateX(-15%) translateY(-24px) scale(0.75);
}

</style>
