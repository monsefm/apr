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
        <!-- <transition name="slide-fade" :duration="1000" > !loader_data -->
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
                            <p class="form-title">PLANTA DE TRATAMIENTO DE AGUAS RESIDUALES</p>          
                            <hr class="new-hr">      
                        </v-col>  
                    </v-row>
                    <v-row>
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.nombre_pta"  
                                @input="convertUpperPtas('nombre_pta')" 
                                label="Nombre de planta de tratamiento*"       
                                class="label-fix-3"                                                     
                                outlined          
                            ></v-text-field>
                        </v-col> 
                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')"> 
                                <v-select
                                v-model="ptas.propiedad"
                                :items="items_propiedad"
                                label="Administración del sistema*"
                                item-text="text"
                                item-value="value"  
                                class="label-fix-3"                                                                          
                                outlined                                                                            
                            >
                            <template v-slot:item="{ item }">
                                <div style="color: #000000!important;">{{ item.text }}</div>
                            </template>
                            </v-select>                                                                         
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.rut"  
                                    @input="formatRutPta" 
                                label="Rut PTAS (xxxxxxxx-x)" 
                                class="label-fix-2"                                                           
                                outlined          
                            ></v-text-field>
                        </v-col> 
                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.año_inicio"  
                                type="text"                                        
                                maxlength="4"    
                                label="Año de puesta en marcha" 
                                class="label-fix-3"                 
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                                <v-select
                                v-model="ptas.etapa"
                                :items="items_etapa_ptas"
                                label="Etapa"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                                <v-select
                                v-model="ptas.estado"
                                :items="items_estado_ptas"
                                label="Estado"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                                <v-select
                                v-model="ptas.camino_acceso"
                                :items="items_camino"
                                label="Camino de acceso"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">                                                                    
                            <v-select
                                v-model="ptas.tecnologia_tratamiento"
                                :items="items_tec_tratamiento"
                                label="Tecnología del sistema"
                                item-text="text"
                                item-value="value"   
                                class="label-fix-3"                                                                         
                                outlined                                                                            
                            >
                            <template v-slot:item="{ item }">
                                <div style="color: #000000!important;">{{ item.text }}</div>
                            </template>
                            </v-select>  
                        </v-col>  
                         <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.hab_diseño_proyecto"  
                                label="Número de unidades domiciliarias beneficiarias del proyecto inicial"  
                                class="label-fix-5"  
                                outlined          
                            ></v-text-field>
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.hab_beneficiados"  
                                label="Número de unidades domiciliarias beneficiarias actuales"    
                                class="label-fix-5"        
                                outlined          
                            ></v-text-field>
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-label>¿Tiene resolución de calificación ambiental?*</v-label>
                            <v-radio-group v-model="ptas.rca" row>
                                <v-radio label="Si" value="SI"></v-radio>
                                <v-radio label="No" value="NO"></v-radio>
                            </v-radio-group>
                        </v-col>  
                         <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.numero_rca"  
                                label="Número de resolución de calificación ambiental"  
                                @input="convertUpperPtas('numero_rca')" 
                                class="label-fix-4"                                                                           
                                outlined          
                            ></v-text-field>
                        </v-col>                        
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-label>¿Tiene resolución sanitaria?*</v-label>
                            <v-radio-group v-model="ptas.resol_sanitaria" row>
                                <v-radio label="Si" value="SI"></v-radio>
                                <v-radio label="No" value="NO"></v-radio>
                            </v-radio-group>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin || user && (user.institucion === 'SEREMI SALUD')) && ptas.resol_sanitaria === 'SI'">
                            <v-text-field                                
                                v-model="ptas.numero_resolucion_sanitaria"  
                                label="Número de resolución sanitaria"     
                                @input="convertUpperPtas('numero_resolucion_sanitaria')"   
                                class="label-fix-3"                                                                      
                                outlined          
                            ></v-text-field>
                        </v-col>   
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-label>¿Tiene sumario sanitario?</v-label>
                            <v-radio-group v-model="ptas.sumario_sanitario" row>
                                <v-radio label="Si" value="SI"></v-radio>
                                <v-radio label="No" value="NO"></v-radio>
                            </v-radio-group>
                        </v-col>                           
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.punto_descarga"  
                                label="Punto de descarga" 
                                @input="convertUpperPtas('punto_descarga')" 
                                class="label-fix-2"
                                outlined          
                            ></v-text-field>
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')"> 
                            <v-text-field                                
                                v-model="ptas.lugar_efluente"
                                @input="convertUpperPtas('lugar_efluente')"   
                                label="Lugar del efluente"     
                                class="label-fix-2"                                                       
                                outlined          
                            ></v-text-field>
                        </v-col>    
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.cantidad_descargada_m3_dia"  
                                label="Cantidad de volumen de agua descargada (m³/día)" 
                                class="label-fix-4"
                                outlined          
                            ></v-text-field>
                        </v-col>   
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-text-field                                
                                v-model="ptas.numero_peas"  
                                label="Número de plantas elevadoras - PEAS (planta elevadora de aguas servidas)"   
                                class="label-fix-6"                                                                          
                                outlined          
                            ></v-text-field>
                        </v-col>  
                         <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SEREMI SALUD')">
                            <v-label>¿Los usuarios pagan tarifa?</v-label>
                            <v-radio-group v-model="ptas.usuarios_pagan_tarifa" row>
                                <v-radio label="Si" value="SI"></v-radio>
                                <v-radio label="No" value="NO"></v-radio>
                            </v-radio-group>
                        </v-col>   
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'SEREMI SALUD')">
                                <v-text-field                                
                                    v-model="ptas.propiedad_terreno"  
                                    label="Propiedad del terreno"   
                                    @input="convertUpperPtas('propiedad_terreno')"
                                    class="label-fix-3"                                                          
                                    outlined          
                                ></v-text-field>
                        </v-col>                                                                     
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'SEREMI SALUD')">                                   
                            <v-file-input                                                                            
                                v-model="file_geometria_pta"                                      
                                label="Geometría*"  
                                append-icon="mdi-paperclip-plus"  
                                :accept="acceptedFormats"    
                                :hint="hint"
                                persistent-hint      
                                class="label-fix-2"              
                                outlined                          
                            ></v-file-input>  
                            <div class="proyect-file-div" v-if="currentID && ptas.geometria_ptas">
                                <span  :style="{'display': (currentID && ptas.geometria_ptas)?'block!important':'none!important'}">{{(ptas.geometria_ptas)?'Geometría ingresada':''}}</span>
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
                            <v-btn v-if="!currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionPtas(user.institucion,'i')" :loading="loader_section_pta" :disabled="!user || !validarFormulario(user.institucion)" >CREAR INFRAESTRUCTURA</v-btn>
                            <v-btn v-if="currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionPtas(user.institucion,'u')" :loading="loader_section_pta">ACTUALIZAR INFRAESTRUCTURA</v-btn>                            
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
            ptas: {                
                ptas_ssr: null,
                nombre_pta: null,                            
                propiedad: null,                
                rut: null,
                "año_inicio": null,
                etapa: null,
                camino_acceso: null,
                tecnologia_tratamiento: null,
                rca: null,
                "hab_diseño_proyecto": null,
                hab_beneficiados: null,
                resol_sanitaria: null,
                sumario_sanitario: null,
                lugar_efluente: null,
                cantidad_descargada_m3_dia: null,
                estado: null,
                usuarios_pagan_tarifa: null,
                punto_descarga: null,
                numero_peas: null,
                numero_rca: null,
                numero_resolucion_sanitaria: null,
                propiedad_terreno: null,
                geometria_ptas: null
            },  
            file_geometria_pta:null,
            id_pta: null,
            messageError: null,  
            geometria_ptas_old: null,         
            loader_section_pta: false,
            items_propiedad: [
                { text: 'COMITE', value: 'COMITE' },
                { text: 'COOPERATIVA', value: 'COOPERATIVA' },
                { text: 'MUNICIPAL', value: 'MUNICIPAL' },
                { text: 'PRIVADO', value: 'PRIVADO' }
            ],
            items_estado_ptas: [
                { text: 'BUENO', value: 'BUENO' },
                { text: 'REGULAR', value: 'REGULAR' },
                { text: 'MALO', value: 'MALO' }
            ],
             items_etapa_ptas: [
                { text: 'EJECUCION', value: 'EJECUCION' },
                { text: 'FORMULACION', value: 'FORMULACION' },
                { text: 'OPERATIVO', value: 'OPERATIVO' }               
            ],
             items_camino: [
                { text: 'PAVIMENTO', value: 'PAVIMENTO' },
                { text: 'RIPIO', value: 'RIPIO' }             
            ],
            items_tec_tratamiento:[
                { text: 'LODOS ACTIVADOS', value: 'LODOS ACTIVADOS' },
                { text: 'LOMBRIFILTRO', value: 'LOMBRIFILTRO' },
                { text: 'MACROFOSA CON AIREACION', value: 'MACROFOSA CON AIREACION' }            
            ],
            breadcrumbs_items: [
                { text: 'SSR', component: 'OptVer', disabled: false },  
                { text: 'Nuevo componente', component: 'ListadoComps', disabled: false },  
                { text: 'PTAS', component: 'FormPtas', disabled: true },        
            ],               
            hint: "Sólo admite formatos .gpx, .kml y .zip (que comprime un shapefile)",
            acceptedFormats: ".zip,.kml,.gpx",           
            loader_data: null, 
            cedeus_admin: false,
            back_component: 'ListadoComps'        
        }
    },
    mounted(){
        console.log('COMPONENTE PTAS')   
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
                    { text: 'Editar componente: PTAS', component: 'FormPtas', disabled: true }
                )
               this.back_component = 'OptVer';
            }
            this.loadPtas();           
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
        convertUpperPtas(propiedad){            
            let inputValue = this.ptas[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.ptas[propiedad] = inputValue;
        },
        formatRutPta() {
            let rutFormateado = this.ptas.rut.replace(/[^\d-]/g, '');
            // Dividir el RUT en parte del número y dígito verificador
            
            if(this.ptas.rut.indexOf('k') !== -1){
                rutFormateado += 'K';
            }
            let partes = rutFormateado.split('-');
            
            // Formatear la parte del número con puntos
            partes[0] = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            
            // Volver a unir la parte del número y el dígito verificador
            rutFormateado = partes.join('-');            
            
            // Actualizar el valor del modelo con el RUT formateado
            this.ptas.rut = rutFormateado;            
        },          
        clean(institucion){
            switch(institucion){   
                case 'SUBSSR':
                    this.ptas.propiedad_terreno = null;
                    this.ptas.geometria_ptas = null;
                    this.file_geometria_pta = null;
                    break;
                case 'SEREMI SALUD':
                    this.ptas.nombre_pta = null;  
                    this.ptas.propiedad = null;                    
                    this.ptas.rut = null;
                    this.ptas.año_inicio = null;
                    this.ptas.estado = null;
                    this.ptas.etapa = null;
                    this.ptas.camino_acceso = null;
                    this.ptas.tecnologia_tratamiento = null;
                    this.ptas.rca = null;
                    this.ptas.hab_diseño_proyecto = null;
                    this.ptas.hab_beneficiados = null;
                    this.ptas.resol_sanitaria = null;
                    this.ptas.sumario_sanitario = null;
                    this.ptas.lugar_efluente = null;
                    this.ptas.cantidad_descargada_m3_dia = null; 
                    this.ptas.usuarios_pagan_tarifa = null;   
                    this.ptas.punto_descarga = null;
                    this.ptas.numero_peas = null;   
                    this.ptas.numero_rca = null;  
                    this.ptas.numero_resolucion_sanitaria = null;  
                    this.ptas.propiedad_terreno = null;
                    this.ptas.geometria_ptas = null;  
                    this.file_geometria_pta = null;
                    break;                
                default:
                    this.ptas.nombre_pta = null; 
                    this.ptas.propiedad = null;                    
                    this.ptas.rut = null;
                    this.ptas.año_inicio = null;
                    this.ptas.estado = null;
                    this.ptas.etapa = null;
                    this.ptas.camino_acceso = null;
                    this.ptas.tecnologia_tratamiento = null;
                    this.ptas.rca = null;
                    this.ptas.hab_diseño_proyecto = null;
                    this.ptas.hab_beneficiados = null;
                    this.ptas.resol_sanitaria = null;
                    this.ptas.sumario_sanitario = null;
                    this.ptas.lugar_efluente = null;
                    this.ptas.cantidad_descargada_m3_dia = null; 
                    this.ptas.usuarios_pagan_tarifa = null;   
                    this.ptas.punto_descarga = null;
                    this.ptas.numero_peas = null;   
                    this.ptas.numero_rca = null;  
                    this.ptas.numero_resolucion_sanitaria = null;  
                    this.ptas.propiedad_terreno = null;
                    this.ptas.geometria_ptas = null;             
                    this.file_geometria_pta = null;                  
                    break;
            }
        },
        validarFormulario(institucion){
            switch(institucion){                              
                case 'SUBSSR':
                    return this.file_geometria_pta;
                    break;  
                case 'SEREMI SALUD':
                    return  this.ptas.nombre_pta && this.ptas.propiedad && this.ptas.rca && this.ptas.resol_sanitaria && this.file_geometria_pta; 
                    break;
                default:             
                    return  this.ptas.nombre_pta && this.ptas.propiedad && this.ptas.rca && this.ptas.resol_sanitaria; 
                    break;
            }
        },   
        eliminarGeom(){
            this.ptas.geometria_ptas = null;
        },              
        async loadPtas(){  
            this.loader_data = true;          
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("ptas/" + this.currentID + "/", header)
                    .then((response) => {                              
                            var resp_pta = response.data;                            
                            this.id_pta = resp_pta.id;                                                                       
                            this.ptas.ptas_ssr = resp_pta.ptas_ssr;
                            this.ptas.nombre_pta = resp_pta.nombre_pta;
                            this.ptas.propiedad = resp_pta.propiedad;
                            this.ptas.rut = resp_pta.rut; 
                            this.ptas.año_inicio = resp_pta.año_inicio; 
                            this.ptas.estado = resp_pta.estado;  
                            this.ptas.camino_acceso = resp_pta.camino_acceso;  
                            this.ptas.etapa = resp_pta.etapa;                           
                            this.ptas.tecnologia_tratamiento = resp_pta.tecnologia_tratamiento; 
                            this.ptas.rca = resp_pta.rca; 
                            this.ptas.hab_diseño_proyecto = resp_pta.hab_diseño_proyecto;
                            this.ptas.hab_beneficiados = resp_pta.hab_beneficiados; 
                            this.ptas.resol_sanitaria = resp_pta.resol_sanitaria; 
                            this.ptas.sumario_sanitario = resp_pta.sumario_sanitario;                           
                            this.ptas.lugar_efluente = resp_pta.lugar_efluente; 
                            this.ptas.cantidad_descargada_m3_dia = resp_pta.cantidad_descargada_m3_dia; 
                            this.ptas.usuarios_pagan_tarifa = resp_pta.usuarios_pagan_tarifa;  
                            this.ptas.punto_descarga = resp_pta.punto_descarga;  
                            this.ptas.numero_peas = resp_pta.numero_peas;  
                            this.ptas.numero_rca = resp_pta.numero_rca; 
                            this.ptas.numero_resolucion_sanitaria = resp_pta.numero_resolucion_sanitaria; 
                            this.ptas.propiedad_terreno = resp_pta.propiedad_terreno;
                            this.ptas.geometria_ptas = resp_pta.geometria_ptas;     
                            this.geometria_ptas_old = resp_pta.geometria_ptas;    
                            
                            this.loader_data = false;
                    })
                    .catch(error => {
                        console.log('error Ptas')
                        this.loader_data = false;
                    })      
                }
        },
        async evalSectionPtas(institucion, opt){            
            var validationError = [];           
            this.loader_section_pta = true;

            switch(institucion){               
                case 'SUBSSR':  
                        if(!this.file_geometria_pta){validationError.push('Geometría ptas requerida');}
                        break;
                case 'SEREMI SALUD':  
                    if(!this.ptas.nombre_pta){validationError.push('Nombre de planta requerido');}
                    if(!this.ptas.propiedad){validationError.push('Adminitración del sistema requerida');}                        
                    if(!this.ptas.rca){validationError.push('Resolución de calificación ambiental requerida');}
                    if(!this.ptas.resol_sanitaria){validationError.push('Resolución sanitaria requerida');}                    
                    if(!this.file_geometria_pta){validationError.push('Geometría ptas requerida');}
                    break;
                default:
                    if(!this.ptas.nombre_pta){validationError.push('Nombre de planta requerido');}
                    if(!this.ptas.propiedad){validationError.push('Adminitración del sistema requerida');}                   
                    if(!this.ptas.rca){validationError.push('Resolución de calificación ambiental requerida');}
                    if(!this.ptas.resol_sanitaria){validationError.push('Resolución sanitaria requerida');}                    
                    if(!this.file_geometria_pta){validationError.push('Geometría ptas requerida');}
                    break;
            }         
                          
            if(opt === 'i'){   
                var id_new_ssr = this.currentSSR;
                this.saveSectionPtas(id_new_ssr,validationError);                
            }
            else{ 
                this.editSectionPtas(validationError);                    
            }            
        }, 
        async saveSectionPtas(id_new_ssr, v_errores){
            var validationError = v_errores;
            this.ptas.ptas_ssr = id_new_ssr;
            this.messageError =  ""; 
            
            if(validationError.length === 0){                      
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }
                
                let respSavePTA = await this.$axios.post('ptas/',this.ptas, header)
                if(respSavePTA.status === 200 || respSavePTA.status === 201){                                
                    if(this.file_geometria_pta){
                        let new_ssr = this.ptas.ptas_ssr;
                        let api_req = '';
                        let filename_pta = (this.file_geometria_pta.name).toLowerCase();
                        if(filename_pta.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                        else if(filename_pta.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; }
                        else if(filename_pta.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; } 
                        
                        let formData = new FormData();  
                        formData.append('id', new_ssr)  
                        formData.append('geometria_ssr', this.file_geometria_pta);  
                        formData.append('model', 'ptas');   
                        
                        let respGeomPTA = await this.$axios.post(api_req, formData, header)
                        if(respGeomPTA.data.status === 'success'){                           
                            this.loader_section_pta = false;
                            this.goComponent(this.back_component);                                  
                        }
                        else{                            
                            this.loader_section_pta = false;
                            this.$toast.error('Ha ocurrido un error al guardar la geometría de Infraestructura de Ptas')                           
                        }
                       
                    }  
                    else{
                        this.loader_section_pta = false;
                        this.goComponent(this.back_component);                         
                    } 
                }
                else{                    
                    this.loader_section_pta = false;
                    this.$toast.error('Ha ocurrido un error al guardar Infraestructura de Ptas')                  
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                              
                
                this.loader_section_pta = false;
                this.$toast.error(this.messageError)
            } 
        },
        async editSectionPtas(v_errores){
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
                        if(this.ptas.geometria_ptas === this.geometria_ptas_old){
                            delete this.ptas['geometria_ptas']
                        } 
                        let respEditPTA = await this.$axios.put('ptas/'+this.id_pta+'/',this.ptas, header)
                        if(respEditPTA.status === 200){
                            if(this.file_geometria_pta){  
                                let api_req = '';
                                let filename_pta = (this.file_geometria_pta.name).toLowerCase();

                                if(filename_pta.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                                else if(filename_pta.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; }
                                else if(filename_pta.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; }                                 
                              
                                let formData = new FormData();  
                                formData.append('id', this.currentSSR)  
                                formData.append('geometria_ssr', this.file_geometria_pta);  
                                formData.append('model', 'ptas');

                                let respGeomPTA = await this.$axios.post(api_req, formData, header)
                                if(respGeomPTA.data.status === 'success'){                                   
                                    this.loader_section_pta = false;
                                    this.goComponent(this.back_component);   
                                }
                                else{                                   
                                    this.loader_section_pta = false;
                                    this.$toast.error('Ha ocurrido un error al actualizar la geometría de la Infraestructura de Ptas');                                                                      
                                }                                                            
                            }
                            else{                               
                                this.loader_section_pta = false;
                                this.goComponent(this.back_component);
                            }
                        }
                        else{                           
                            this.loader_section_pta = false;
                            this.$toast.error('Ha ocurrido un error al actualizar la Infraestructura de Ptas') 
                        }
                    }
                    else{
                        this.saveSectionPtas(this.currentSSR,v_errores);
                    }
                }
                catch(error){                  
                    this.loader_section_pta = false;                                  
                    this.$toast.error('Ha ocurrido un error al actualizar la Infraestructura de  Ptas')
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                               
                
                this.loader_section_pta = false;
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
   transform: translateX(-28%) translateY(-24px) scale(0.75);
}

.label-fix-2::v-deep .v-label--active{
    transform: translateX(-19%) translateY(-24px) scale(0.75);
}

.label-fix-3::v-deep .v-label--active{
    transform: translateX(-16.5%) translateY(-24px) scale(0.75);
}

.label-fix-4::v-deep .v-label--active{
    transform: translateX(-15%) translateY(-24px) scale(0.75);
}

.label-fix-5::v-deep .v-label--active{
    transform: translateX(-14.5%) translateY(-24px) scale(0.75);
}

.label-fix-6::v-deep .v-label--active{
    transform: translateX(-13.5%) translateY(-24px) scale(0.75);
}
</style>
