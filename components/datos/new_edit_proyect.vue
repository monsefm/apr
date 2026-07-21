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
                            <p :style="{'visibility': (title_component === 'Editar registro')?'visible!important':'hidden!important'}"  class="subtitle-2 user-subtitle">CÓDIGO SSR: <span class="user-subtitle-detail">{{currentSSR}}</span></p> 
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
            <!-- <transition name="slide-fade" :duration="1000" > && loader_data===false -->
            <v-row v-if="responseData !== true" style="background: #F5F5F5;" data-aos="fade-right" data-aos-duration="1000" > 
                <v-col cols=12>
                    <v-container align="justify" class="context-box2" fluid>
                        <v-row>
                            <v-col cols=12 class="new-proyect-box">
                                <v-alert
                                    border="bottom"
                                    color="#2FAFAF"                                   
                                    type="warning"
                                    icon="mdi-message-alert-outline"
                                    class="new-proyect-alert"
                                >
                                <div class="new-proyect-alert-body ml-3">
                                    <h3 class="new-proyect-alert-title">Sobre el llenado del formulario:</h3>
                                    <p class="new-proyect-alert-text subtitle-1">• Para asegurar la calidad de los datos, los campos se completan automáticamente con mayúsculas.</p>
                                    <p class="new-proyect-alert-text subtitle-1"> • Los campos obligatorios están marcados con *</p>
                                    <div  v-if="this.user && this.user.institucion !== '' && this.proyecto.estado_ssr === 'EN FUNCIONAMIENTO'" >
                                        <br>
                                        <h3 class="new-proyect-alert-text subtitle-1"><b>** Si desea volver al estado 'EN PROYECTO', debe comunicarse con el administrador al correo: admin@admin.com **</b></h3>
                                    </div>
                                </div>                              
                                </v-alert>
                            </v-col>
                        </v-row>
                        <v-form class="newdata-form" ref="form" enctype="multipart/form-data">
                            <v-row class="mt-2">
                                <v-col sm="12" md="6" class="col-form-space">
                                        <v-text-field                                
                                            v-model="proyecto.nombre_sistema" 
                                            @input="convertUpper('nombre_sistema')"  
                                            label="Nombre oficial de la instalación" 
                                            class="proy-label-fix-3"                                                             
                                            outlined          
                                        ></v-text-field>
                                </v-col> 
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-select
                                        v-model="proyecto.estado_ssr"
                                        :items="items_estado"
                                        label="Estado"
                                        item-text="text"
                                        item-value="value"   
                                        class="proy-label-fix-2" 
                                        :disabled="proy_estado"                                                                          
                                        outlined                                                                            
                                    >
                                    <template v-slot:item="{ item }">
                                        <div style="color: #000000!important;">{{ item.text }}</div>
                                    </template>
                                    </v-select> 
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-select
                                        v-model="proyecto.etapa_diseño"
                                        :items="items_etapa"
                                        label="Fase de inversión en etapa de Diseño"
                                        item-text="text"
                                        item-value="value"   
                                        class="proy-label-fix-3"                                                                           
                                        outlined                                                                            
                                    >
                                    <template v-slot:item="{ item }">
                                        <div style="color: #000000!important;">{{ item.text }}</div>
                                    </template>
                                    </v-select> 
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">                                       
                                    <v-text-field
                                        v-model="proyecto.fecha_inicio_diseño" 
                                        label="Fecha de inicio etapa de Diseño"                        
                                        readonly
                                        class="proy-label-fix-3"
                                        outlined    
                                    >
                                        <template v-slot:append>
                                            <v-icon @click="showDatePickerD">mdi-calendar</v-icon>
                                        </template>
                                    </v-text-field>
                                    <v-dialog v-model="dialogD" persistent max-width="290">                                      
                                        <v-date-picker ref="datePicker" v-model="proyecto.fecha_inicio_diseño" @input="closeDatePickerD">
                                            <v-spacer></v-spacer>
                                            <v-btn
                                                text
                                                color="primary"
                                                @click="cleanDateD"
                                            >
                                                Limpiar
                                            </v-btn>
                                        </v-date-picker>
                                    </v-dialog>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-select
                                        v-model="proyecto.etapa_ejecucion"
                                        :items="items_etapa"
                                        label="Fase de inversión en etapa de Ejecución"
                                        item-text="text"
                                        item-value="value"   
                                        class="proy-label-fix-3"                                                                           
                                        outlined                                                                            
                                    >
                                    <template v-slot:item="{ item }">
                                        <div style="color: #000000!important;">{{ item.text }}</div>
                                    </template>
                                    </v-select> 
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">                                       
                                    <v-text-field
                                        v-model="proyecto.fecha_inicio_ejecucion" 
                                        label="Fecha de inicio etapa de Ejecución"                        
                                        readonly
                                        class="proy-label-fix-3"
                                        outlined    
                                    >
                                        <template v-slot:append>
                                            <v-icon @click="showDatePickerE">mdi-calendar</v-icon>
                                        </template>
                                    </v-text-field>
                                    <v-dialog v-model="dialogE" persistent max-width="290">                                      
                                        <v-date-picker ref="datePicker" v-model="proyecto.fecha_inicio_ejecucion" @input="closeDatePickerE">
                                            <v-spacer></v-spacer>
                                            <v-btn
                                                text
                                                color="primary"
                                                @click="cleanDateE"
                                            >
                                                Limpiar
                                            </v-btn>
                                        </v-date-picker>
                                    </v-dialog>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-select
                                        v-model="proyecto.fuente_financiacion"
                                        :items="items_financ"
                                        label="Fuente de financiación*"
                                        item-text="text"
                                        item-value="value" 
                                        class="proy-label-fix-1"                                                                             
                                        outlined                                                                            
                                    >
                                    <template v-slot:item="{ item }">
                                        <div style="color: #000000!important;">{{ item.text }}</div>
                                    </template>
                                    </v-select> 
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-text-field                                
                                        v-model="proyecto.monto"  
                                        label="Monto de la financiación" 
                                        class="proy-label-fix-1"                                                                                                     
                                        outlined          
                                    ></v-text-field>
                                </v-col>  
                                <v-col sm="12" md="6" class="col-form-space">                                    
                                     <v-text-field        
                                        v-model="proyecto.año_inversion"  
                                        label="Año de inicio de la inversión"                                        
                                        type="text"
                                        class="proy-label-fix-1"                                                                                                                                     
                                        outlined                                         
                                    ></v-text-field>
                                </v-col> 
                                <v-col sm="12" md="6" class="col-form-space">                                    
                                     <v-text-field                                                                  
                                        v-model="proyecto.numero_arranques"  
                                        label="Número de arranques al período de evaluación"                                        
                                        type="text"   
                                        class="proy-label-fix-3"                                                                                                                                                         
                                        outlined 
                                    ></v-text-field>
                                </v-col>       
                                <v-col sm="12" md="6" class="col-form-space">      
                                    <v-textarea
                                        v-model="proyecto.detalle"  
                                        label="Detalle"   
                                        no-resize
                                        rows="1"    
                                        @input="convertUpper('detalle')"   
                                        class="proy-label-fix-2"  
                                        outlined                                                                              
                                    ></v-textarea>
                                </v-col>                            
                                <v-col sm="12" md="6" class="col-form-space">                                   
                                    <v-file-input
                                        id="file_geometria"
                                        v-model="file_geometria"                                      
                                        label="Geometría"                                         
                                        append-icon="mdi-paperclip-plus"  
                                        :accept="acceptedFormats"    
                                        :hint= hint
                                        persistent-hint  
                                        class="proy-label-fix-2"                                       
                                        outlined                               
                                    ></v-file-input>  
                                    <div class="proyect-file-div" v-if="title_component === 'Editar registro' && proyecto.geometria_ssr">
                                        <span  :style="{'display': (title_component === 'Editar registro' && proyecto.geometria_ssr)?'block!important':'none!important'}">{{(proyecto.geometria_ssr)?'Geometría ingresada':''}}</span>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on, attrs }">
                                                <v-icon
                                                    class="mr-2"
                                                    color="#ff5252"                                       
                                                    v-bind="attrs"
                                                    v-on="on"                        
                                                   @click="eliminarGeom()"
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
                                <v-col sm="12" align="center">   
                                    <v-btn  type="outlined" class="proy-btn-2" color="link" @click.prevent="clean">LIMPIAR</v-btn>
                                    <v-btn  v-if="currentProyect" type="outlined" class="comp-btn-2" color="link" @click.prevent="goComponent(back_component)">CANCELAR</v-btn>
                                    <v-btn v-if="!$store.state.component.code_ssr && !$store.state.component.id_proyect"  class="step-btn"  color="success" @click.prevent="saveProyect" :loading="loader" :disabled="!validarFormulario()">CREAR REGISTRO</v-btn>
                                    <v-btn v-if="currentProyect"  class="step-btn"  color="success" @click.prevent="editProyect" :loading="loader">GUARDAR CAMBIOS</v-btn>                                    
                                </v-col>
                            </v-row>
                        </v-form>
                    </v-container>
                </v-col>
           </v-row>
            <!--  </transition>  -->
           <!-- INSERTAR LOADING FORM AQUI-->
           <!--LoaderForm :loader_data="loader_data" /-->
            <transition name="fade"> 
                <v-row v-if="responseData===true" style="background: #F5F5F5;">
                    <v-col cols=12 class="new-data-box">
                        <SuccessMessage :user="user" :message="responseDataMessage" :currentSSR="currentSSR" :btn_option="btn_option" :opt="opt" :currentProyect="new_proyect" />
                    </v-col>
                </v-row>
            </transition>
        </v-container>           
    </div>
</template>


<script>
import LogoIcon from "@/assets/icons/logo_icon"
import SuccessMessage from "@/components/datos/success_message"
import LoaderForm from "@/components/loading-form"

export default {
  components: {LogoIcon, SuccessMessage, LoaderForm},
   data() {
        return {
            user: null,
            accountUser:{
                username: '',
                profile: ''
            },
            hint: "Sólo admite formatos .gpx, .kml y .zip (que comprime un shapefile)",
            acceptedFormats: ".zip,.kml,.gpx",  
            loader_data: null,           
            currentProyect:(this.$store.state.component.id_proyect !== null)?this.$store.state.component.id_proyect:null,
            currentSSR: (this.$store.state.component.ssr_code !== null)?this.$store.state.component.ssr_code:null,
            title_component: (this.$store.state.component.id_proyect === null || this.$store.state.component.id_proyect === '')?"Nuevo registro":"Editar registro", 
            proyecto:{
                codigo_id_ssr_proyectada: null, 
                nombre_sistema: null,                
                fuente_financiacion: null,
                monto: null,
                "año_inversion": null,
                numero_arranques: null,
                numero_beneficiarios: null,
                detalle: null,
                estado_ssr: 'EN PROYECTO',
                "etapa_diseño": null,
                "fecha_inicio_diseño": null,
                etapa_ejecucion: null,
                fecha_inicio_ejecucion: null,
                geometria_ssr: null
            },
            file_geometria: null, 
            geometria_old: null,  
            dialogD: false, 
            dialogE: false,          
            // items_etapa:[
            //     {text: 'EN DISEÑO', value: 'EN DISEÑO'},
            //     {text: 'EN ESTUDIO', value: 'EN ESTUDIO'},
            //     {text: 'EN FORMULACION', value: 'EN FORMULACION'},
            //     {text: 'EN CONSTRUCCION', value: 'EN CONSTRUCCION'},
            //     {text: 'MEJORAMIENTO DE LA RED', value: 'MEJORAMIENTO DE LA RED'},
            //     {text: 'EN LICITACION', value: 'EN LICITACION'}
            // ],
            items_etapa:[
                {text: 'INICIADA', value: 'INICIADA'},
                {text: 'NO INICIADA', value: 'NO INICIADA'}                
            ],
            items_financ:[
                {text: 'DOH', value: 'DOH'},
                {text: 'MUNICIPAL', value: 'MUNICIPAL'},
                {text: 'POR LICITAR', value: 'POR LICITAR'},
                {text: 'SUBDERE', value: 'SUBDERE'},
                {text: 'MUNICIPAL - DOH', value: 'MUNICIPAL - DOH'}
            ],
            items_estado:[
                { text: 'EN FUNCIONAMIENTO', value: 'EN FUNCIONAMIENTO' },
                { text: 'EN PROYECTO', value: 'EN PROYECTO' }
            ], 
            loader: false,              
            dialog: false,                         
            messageError: '',
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Crear registro', component: 'SelectRegister', disabled: false },  
                { text: 'En nueva instalación', component: 'Proyecto', disabled: true },             
            ],
            responseData: false,
            responseDataMessage: '',
            btn_option: true,
            proy_estado: true,
            opt: 'p',
            new_proyect: null,
            back_component: (this.$store.state.component.ssr_option === 'p')?'OptVer':'ListadoComps',      
        };
    },
    mounted(){
        this.user = this.$auth.$storage.getUniversal("user");
        this.accountUser.username = this.$store.state.login.username;

        if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion === ''){
            this.accountUser.profile = this.$store.state.login.perfil;
        }
        else if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion !== ''){
            this.accountUser.profile = this.$store.state.login.perfil + '-' +this.$store.state.login.institucion;
        }
        else{
             this.accountUser.profile = this.$store.state.login.institucion;
        }        
        if(this.accountUser.profile === '' && !this.$store.state.login.username){
            if(this.user.perfil=== 'ADMIN' && this.user.institucion === ''){
                this.accountUser.profile = this.user.perfil;
            }
            else if(this.user.perfil === 'ADMIN' && this.user.institucion !== ''){
                this.accountUser.profile = this.user.perfil + '-' +this.user.institucion;
            }
            else{
                this.accountUser.profile = this.user.institucion;
            }           
            this.accountUser.username = this.user.username;
        }
       
        // console.log('currentSSR: '+this.currentSSR + ' y currentProyect:'+this.currentProyect)
        if(this.currentSSR && this.currentProyect){
            this.breadcrumbs_items = [];
            this.breadcrumbs_items.push({ text: 'Registros activos', component: 'ListadoDatos', disabled: false }, 
                { text: this.currentSSR, component: 'OptVer', disabled: false }, 
                { text: 'Editar registro', component: 'Proyecto', disabled: true }
            )
            this.loadProyect();
           
        }       
    },
    
    methods:{       
        clean(){

            this.proyecto.nombre_sistema = null;           
            this.proyecto.fuente_financiacion = null;
            this.proyecto.monto = null;
            this.proyecto.año_inversion = null;
            this.proyecto.numero_arranques = null;
            this.proyecto.numero_beneficiarios = null;   
            this.proyecto.detalle = null;
            this.proyecto.geometria_ssr = null;
            this.proyecto.etapa_diseño = null;
            this.proyecto.fecha_inicio_diseño = null;
            this.proyecto.etapa_ejecucion = null;
            this.proyecto.fecha_inicio_ejecucion = null;
            this.file_geometria = null
            if(this.currentSSR && this.currentProyect){ this.proyecto.estado_ssr = null;}
           
        },
        validarFormulario(){
            return this.proyecto.fuente_financiacion;
        },        
        async saveProyect(){             
            //this.proyecto[propiedad] = (/^[0-9]+$/.test(this.proyecto[propiedad]) === false)?'':this.proyecto[propiedad];  
            this.loader = true;         
            var validationError = [];
            this.messageError =  "";             
            
            if (!this.proyecto.fuente_financiacion){validationError.push('Fuente de financiamiento requerida');}
            
            if(this.proyecto.monto && /^[0-9]+$/.test(this.proyecto.monto) === false){
                validationError.push('Monto debe ser numérico')
            }

            if(this.proyecto.año_inversion && /^[0-9]+$/.test(this.proyecto.año_inversion) === false){
                validationError.push('Año de inversión debe ser numérico')
            }
            if(this.proyecto.numero_arranques && /^[0-9]+$/.test(this.proyecto.numero_arranques) === false){
                validationError.push('Número de arranques debe ser numérico')
            }                    
            
            // this.loader = false;
            // this.currentSSR = 'SSR10603';
            // this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO';
            // this.new_proyect = 96;
            // this.responseData = true;    
            // return;
            if(validationError.length === 0){   
                try{
                    const newSSR = await this.$axios.get('newSSR/');
                    if(newSSR.status === 200){
                        this.proyecto.codigo_id_ssr_proyectada =  newSSR.data['new_ssr']; 
                        this.proyecto.numero_beneficiarios = parseInt(parseInt(this.proyecto.numero_arranques) * 3.1);                   
                        let header = {
                                headers : {                    
                                    'Authorization': this.$auth.strategy.token.get()             
                                }
                        }
                        
                        let respSaveProyect = await this.$axios.post('proyecto/',this.proyecto, header)
                        
                        if(respSaveProyect.status === 200 || respSaveProyect.status === 201){   
                            this.currentSSR = this.proyecto.codigo_id_ssr_proyectada;  
                            this.new_proyect =  respSaveProyect.data.id;                  
                            if(this.file_geometria){
                                let id_new_proyect = respSaveProyect.data.id;                               
                                let api_req = '';
                                let filename_proy = (this.file_geometria.name).toLowerCase();
                                
                                if(filename_proy.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                                else if(filename_proy.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; } 
                                else if(filename_proy.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; } 
                                
                                let formData = new FormData();  
                                formData.append('id', id_new_proyect)  
                                formData.append('geometria_ssr', this.file_geometria);  
                                formData.append('model', 'proyecto');       
                                
                                let respGeomProyect = await this.$axios.post(api_req, formData, header)
                                if(respGeomProyect.data.status === 'success'){                           
                                    this.loader = false;
                                    this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO';
                                    this.responseData = true;                            
                                }
                                else{                            
                                    this.loader = false;
                                    this.$toast.error('Ha ocurrido un error al guardar la geometría de la Nueva instalación')                           
                                }
                            }  
                            else{                       
                                this.loader = false;
                                this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO';
                                this.responseData = true;           
                            } 
                        }
                        else{                   
                            this.loader = false;
                            this.$toast.error('Ha ocurrido un error al guardar la Nueva instalación')
                        }   
                    }
                }
                catch(error){                    
                    console.log(error);
                    this.$toast.error('Ha ocurrido un error al ingresar la Nueva instalación')
                    this.loader = false;                         
                }
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
               
               this.loader = false;
               this.$toast.error(this.messageError)
            }
        },
        async loadProyect(){
            this.loader_data = true;
            this.proyecto.estado_ssr = null;

             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("proyecto/" + this.currentProyect +"/", header)
                    .then((response) => {                            
                            this.currentProyect = response.data.id; 
                            this.proyecto.codigo_id_ssr_proyectada =response.data.codigo_id_ssr_proyectada; 
                            this.proyecto.nombre_sistema = response.data.nombre_sistema;
                            this.proyecto.etapa_diseño = response.data.etapa_diseño;
                            this.proyecto.fecha_inicio_diseño = response.data.fecha_inicio_diseño;
                            this.proyecto.etapa_ejecucion = response.data.etapa_ejecucion;
                            this.proyecto.fecha_inicio_ejecucion = response.data.fecha_inicio_ejecucion; 
                            this.proyecto.fuente_financiacion = response.data.fuente_financiacion; 
                            this.proyecto.monto = response.data.monto; 
                            this.proyecto.año_inversion = response.data.año_inversion; 
                            this.proyecto.numero_arranques = response.data.numero_arranques; 
                            this.proyecto.numero_beneficiarios = response.data.numero_beneficiarios; 
                            this.proyecto.detalle = response.data.detalle; 
                            this.proyecto.estado_ssr = response.data.estado_ssr;
                            this.proyecto.geometria_ssr = response.data.geometria_ssr; 
                            this.geometria_old = response.data.geometria_ssr; 

                            if(this.user && ((this.user.perfil=== 'ADMIN' && this.user.institucion === '') || (this.user.institucion !== '' && this.proyecto.estado_ssr === 'EN PROYECTO'))){
                                this.proy_estado = false;
                            }   
                            
                             
                            this.loader_data = false;
                    });      
                }
        },
        async editProyect(){                       
            this.loader = true;         
            var validationError = [];
            this.messageError =  "";                    
           
            if (!this.proyecto.fuente_financiacion){validationError.push('Fuente de financiamiento requerida');}

            
            if(this.proyecto.monto && /^[0-9]+$/.test(this.proyecto.monto) === false){
                validationError.push('Monto debe ser numérico')
            }

            if(this.proyecto.año_inversion && /^[0-9]+$/.test(this.proyecto.año_inversion) === false){
                validationError.push('Año de inversión debe ser numérico')
            }
            if(this.proyecto.numero_arranques && /^[0-9]+$/.test(this.proyecto.numero_arranques) === false){
                validationError.push('Número de arranques debe ser numérico')
            }
           
            if(validationError.length === 0){   
                try{  
                    let header = {
                            headers : {                    
                                'Authorization': this.$auth.strategy.token.get()             
                            }
                    }
                     
                    if(this.proyecto.geometria_ssr === this.geometria_old){
                                delete this.proyecto['geometria_ssr']
                    }

                    this.proyecto.numero_beneficiarios = parseInt(parseInt(this.proyecto.numero_arranques) * 3.1);

                    let respEditProyect = await this.$axios.put('proyecto/'+this.currentProyect+'/',this.proyecto, header)
                    if(respEditProyect.status === 200){
                        if(this.file_geometria){
                            let api_req = '';
                            let modelGeom = (this.proyecto.estado_ssr === 'EN FUNCIONAMIENTO')?'proy_funcionamiento':'proyecto';

                            let filename_proy = (this.file_geometria.name).toLowerCase();                                
                            if(filename_proy.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                            else if(filename_proy.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; } 
                            else if(filename_proy.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; }                                                     
                            
                            let formData = new FormData();  
                            formData.append('id', this.currentProyect)  
                            formData.append('geometria_ssr', this.file_geometria);  
                            formData.append('model', modelGeom);
                        
                            let respGeomProyect = await this.$axios.post(api_req, formData, header)
                            if(respGeomProyect.data.status === 'success'){                                   
                                this.loader = false;
                                this.volver();
                            }
                            else{                                   
                                this.loader = false;
                                this.$toast.error('Ha ocurrido un error al actualizar la geometría de la nueva instalación');                                                                      
                            } 
                        }
                        else{                                
                            this.loader = false;     
                            this.volver();
                        }
                    }
                    else{                           
                        this.loader = false;
                        this.$toast.error('Ha ocurrido un error al actualizar la nueva instalación')
                    }                                      
                }
                catch(error){
                    console.log(error)
                    this.loader = false;
                    this.$toast.error('Error - Ha ocurrido un error al actualizar la nueva instalación')  
                }
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
               
               this.loader = false;
               this.$toast.error(this.messageError)
            }
        },       
         volver(){
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null);            
            this.$store.commit("component/putSSRoption", null); 

            this.$store.commit("component/putSSRcode", this.currentSSR); 
            this.$store.commit("component/putIDProyect", this.currentProyect);
            this.$store.commit("component/putSSRoption", 'p'); 

            this.$store.commit("component/changeComponent", 'OptVer');  
            this.$emit('current-component','OptVer')  
        },       
        convertUpper(propiedad){      
            let inputValue = this.proyecto[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.proyecto[propiedad] = inputValue;
        },
        eliminarGeom(){
            this.proyecto.geometria_ssr = null;
        },
        showDatePickerD() {           
            this.dialogD = true;
        },
        closeDatePickerD() {
            this.dialogD = false;            
        },
        cleanDateD(){
            this.proyecto.fecha_inicio_diseño = null;
            this.closeDatePickerD();
        }, 
        showDatePickerE() {           
            this.dialogE = true;
        },
        closeDatePickerE() {
            this.dialogE = false;            
        },
        cleanDateE(){
            this.proyecto.fecha_inicio_ejecucion = null;
            this.closeDatePickerE();
        }, 
        goComponent(val){
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
        }  
    },
    watch: {
        proyecto: {
            deep: true,
            handler() {
                this.validarFormulario();
            }
        }
    }
}


</script>


<style lang="scss">
.new-proyect-box{
    margin-top: 1rem;
    // margin-bottom: 1rem;
}
.new-proyect-alert{
    padding: 1rem 1.5rem;
}
.new-proyect-alert-body{
    margin-left: 2rem;
}
.new-proyect-alert-title{    
    font-family: "Libre Franklin";
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: left;
    text-transform: uppercase;
}
.new-proyect-alert-text{
    font-family: "Libre Franklin";
    font-size: 14px;
    font-weight: 400;
    line-height: 22px;
    letter-spacing: 1px;
    text-align: left;
}



.step-btn{
  border: 1px solid $darkGreen;
  background: linear-gradient(0deg, $darkGreen, $darkGreen),linear-gradient(0deg, $lightGrey, $lightGrey);
  color: white!important;
  text-transform: uppercase;
}

.proy-btn{
    border: 1px solid $darkBlue!important;;
    background: linear-gradient(0deg, $darkBlue, $darkBlue),
    linear-gradient(0deg, $lightGrey, $lightGrey);
    text-transform: uppercase;
}
.proy-btn-2{
    color: $darkBlue;
}

.v-text-field--outlined .v-input__prepend-outer, .v-text-field--outlined .v-input__append-outer {
	display: none !important;
}


.v-file-input .v-file-input__text:hover{
	cursor: pointer;
}

.v-text-field__details {
	padding: 0!important;
}

.proyect-file-div{
    font-size: 13px;
    font-weight: 600;
    background-color: $darkBlue;
    color: white;
    padding: 0.2rem 1rem;
    border-radius: 4px; 
    display: flex;
    align-items: center!important;
    justify-content: space-between;
}

.fade-enter-active, .fade-leave-active{ 
  transition: opacity .5s;
}
.fade-enter, .fade-leave-to,  .fade-leave-active{
  opacity: 0;
}




.proy-label-fix-1 .v-label--active{
   transform: translateX(-17%) translateY(-24px) scale(0.75);
}

.proy-label-fix-2 .v-label--active{
   transform: translateX(-25%) translateY(-24px) scale(0.75);
}

.proy-label-fix-3 .v-label--active{
   transform: translateX(-15%) translateY(-24px) scale(0.75);
}


@media(max-width: 960px){
   .new-card-box1{       
        justify-content: normal!important;
    }
    .select-new-card{
        margin: auto!important;
    }
    
}

</style>