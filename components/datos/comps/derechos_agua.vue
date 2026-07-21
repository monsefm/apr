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
                            <p class="form-title">DERECHOS DE AGUA {{tipo_da}}</p>          
                            <hr class="new-hr">      
                        </v-col>  
                    </v-row>
                    <v-row>
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.codigo_expediente"
                                @input="convertUpperDA('codigo_expediente')"                                                                             
                                label="Código de expediente" 
                                class="label-fix-2"                                                           
                                outlined          
                            ></v-text-field>                                                                     
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.nombre_ssr"  
                                @input="convertUpperDA('nombre_ssr')"                                                                                 
                                label="Nombre oficial SSR"   
                                class="label-fix-2"                                
                                outlined          
                            ></v-text-field>
                            
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-select
                                v-model="derechos_agua.tipo_asignacion_ssr"
                                :items="items_tipo_asignacion_ssr"
                                label="Tipo de asignación a SSR"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.numero_solicitud"  
                                label="Número de solicitudes" 
                                class="label-fix-2"                      
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.nombre_solicitante"
                                @input="convertUpperDA('nombre_solicitante')" 
                                label="Nombre del solicitante"  
                                class="label-fix-2"                                                          
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.unidad_resolucion_oficio_cbr"
                                @input="convertUpperDA('unidad_resolucion_oficio_cbr')" 
                                label="Unidad administrativa generadora de resolución, oficio, CBR"    
                                class="label-fix-5"                                                        
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">                                       
                            <v-text-field
                                v-model="derechos_agua.fecha_resolucion" 
                                label="Fecha de resolución"                        
                                readonly
                                class="label-fix-2"
                                outlined    
                            >
                                <template v-slot:append>
                                    <v-icon @click="showDatePickerR">mdi-calendar</v-icon>
                                </template>
                            </v-text-field>
                            <v-dialog v-model="dialogR" persistent max-width="290">                                      
                                <v-date-picker ref="datePicker" v-model="derechos_agua.fecha_resolucion" @input="closeDatePickerR">
                                    <v-spacer></v-spacer>
                                    <v-btn
                                        text
                                        color="primary"
                                        @click="cleanDateR"
                                    >
                                        Limpiar
                                    </v-btn>
                                </v-date-picker>
                            </v-dialog>
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.numero_resolucion"                                                                              
                                label="Número de resolución*"  
                                class="label-fix-2"                                                          
                                outlined          
                            ></v-text-field>
                        </v-col>
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">                                       
                            <v-text-field
                                v-model="derechos_agua.toma_razon" 
                                label="Toma de razón"                        
                                readonly
                                class="label-fix-1"
                                outlined    
                            >
                                <template v-slot:append>
                                    <v-icon @click="showDatePickerTR">mdi-calendar</v-icon>
                                </template>
                            </v-text-field>
                            <v-dialog v-model="dialogTR" persistent max-width="290">                                      
                                <v-date-picker ref="datePicker" v-model="derechos_agua.toma_razon" @input="closeDatePickerTR">
                                    <v-spacer></v-spacer>
                                    <v-btn
                                        text
                                        color="primary"
                                        @click="cleanDateTR"
                                    >
                                        Limpiar
                                    </v-btn>
                                </v-date-picker>
                            </v-dialog>
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                                <v-select
                                v-model="derechos_agua.tipo_uso_derecho_agua"
                                :items="items_tipo_da"
                                label="Tipo del uso del derecho de agua"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-select
                                v-model="derechos_agua.tipo_fuente"
                                :items="items_clasificacion_agua"
                                label="Tipo de fuente*"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.fuente_derecho_agua"  
                                @input="convertUpperDA('fuente_derecho_agua')" 
                                label="Fuente de origen del derecho de agua"
                                class="label-fix-3"                                                            
                                outlined          
                            ></v-text-field>
                        </v-col>
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'">
                            <v-text-field                                
                                v-model="derechos_agua.cuenca"  
                                @input="convertUpperDA('cuenca')" 
                                label="Cuenca hidrológica*" 
                                class="label-fix-2"                                                           
                                outlined          
                            ></v-text-field>
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'">
                            <v-text-field                                
                                v-model="derechos_agua.subcuenca"  
                                @input="convertUpperDA('subcuenca')" 
                                label="Subcuenca hidrológica"        
                                class="label-fix-2"                                                    
                                outlined          
                            ></v-text-field>
                        </v-col>
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'">
                            <v-text-field                                
                                v-model="derechos_agua.sub_subcuenca"  
                                @input="convertUpperDA('sub_subcuenca')" 
                                label="Sub-subcuenca hidrológica"
                                class="label-fix-3"                                                            
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-select
                                v-model="derechos_agua.ejercicio_derecho"
                                :items="items_ejercicio_da"
                                label="Ejercicio del derecho"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-select
                                v-model="derechos_agua.definicion_derecho_agua"
                                :items="items_definicion_da"
                                label="Definición del derecho de agua"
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
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.caudal_anual_promedio_ltrs_seg"  
                                label="Caudal anual promedio"
                                class="label-fix-3"                                                           
                                outlined          
                            ></v-text-field>
                        </v-col>                                                                     
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'">
                            <v-text-field                                
                                v-model="derechos_agua.caudal_ecologico_promedio_ltrs_seg"  
                                label="Caudal ecológico promedio"
                                class="label-fix-3"                                                            
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'">
                            <v-text-field                                
                                v-model="derechos_agua.nombre_acuifero_sector_hidrogeologico"  
                                @input="convertUpperDA('nombre_acuifero_sector_hidrogeologico')" 
                                label="Nombre del acuífero o sector hidrogeológico al que pertenece" 
                                class="label-fix-5"                                                           
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'">
                            <v-text-field                                
                                v-model="derechos_agua.nombre_shac"  
                                @input="convertUpperDA('nombre_shac')" 
                                label="Nombre del sector hidrogeológico de aprovechamiento común (CHAC)"   
                                class="label-fix-5"                                                         
                                outlined          
                            ></v-text-field>
                        </v-col>  
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'">
                            <v-text-field                                
                                v-model="derechos_agua.volumen_m3"                                                                              
                                label="Volumen (M³)" 
                                class="label-fix-1"                                                           
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'">
                            <v-text-field                                
                                v-model="derechos_agua.radio_mtrs"                                                                              
                                label="Radio (metros)"  
                                class="label-fix-2"                                                          
                                outlined          
                            ></v-text-field>
                        </v-col> 
                        <v-col sm="12" md="6" class="col-form-space" v-if="(cedeus_admin|| user && (user.institucion === 'DGA')) && derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'">
                            <v-text-field                                
                                v-model="derechos_agua.profundidad_mtrs"                                                                              
                                label="Profundidad (metros)"  
                                class="label-fix-3"                                                          
                                outlined          
                            ></v-text-field>
                        </v-col>   
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA')">
                            <v-text-field                                
                                v-model="derechos_agua.detalles_convenio_gestion"  
                                @input="convertUpperDA('detalles_convenio_gestion')"                                                                                 
                                label="Detalles de convenio de gestión"   
                                class="label-fix-3"                                
                                outlined          
                            ></v-text-field>
                            
                        </v-col>                                                      
                        <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'DGA' || user.institucion === 'GORE')">                                   
                            <v-file-input                                                                            
                                v-model="file_geometria_da"                                      
                                label="Geometría*"                                       
                                outlined
                                append-icon="mdi-paperclip-plus"  
                                :accept="acceptedFormats"    
                                :hint="hint"
                                persistent-hint  
                                class="label-fix-1"                               
                            ></v-file-input>  
                            <div class="proyect-file-div" v-if="currentID && derechos_agua.geometria_derechos_aguas">
                                <span  :style="{'display': (currentID && derechos_agua.geometria_derechos_aguas)?'block!important':'none!important'}">{{(derechos_agua.geometria_derechos_aguas)?'Geometría ingresada':''}}</span>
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
                            <v-btn v-if="!currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionDA(user.institucion,'i')" :loading="loader_section_da" :disabled="!user || !validarFormulario(user.institucion)" >CREAR INFRAESTRUCTURA</v-btn>
                            <v-btn v-if="currentID" class="comp-btn"  color="primary" @click.prevent="evalSectionDA(user.institucion,'u')" :loading="loader_section_da">ACTUALIZAR INFRAESTRUCTURA</v-btn>                            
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
            tipo_da: (this.$store.state.component.tipo_da === 'sub')?' SUBTERRÁNEO':' SUPERFICIAL',
            title_component: (this.$store.state.component.id === null)?"Nuevo componente":"Editar componente", 
            derechos_agua:{               
                codigo_id_ssr_da: null,
                codigo_expediente: null,
                numero_solicitud: null,                            
                nombre_ssr: null,
                nombre_solicitante: null,
                unidad_resolucion_oficio_cbr: null,
                fecha_resolucion: null,
                numero_resolucion: null,
                toma_razon: null,
                tipo_uso_derecho_agua: null,
                tipo_derecho_agua: (this.$store.state.component.tipo_da === 'sub')?'SUBTERRANEA':'SUPERFICIAL',                
                tipo_fuente: null,
                cuenca: (this.$store.state.component.tipo_da === 'sub')?'SUBTERRANEA':null,
                subcuenca: null,
                sub_subcuenca: null,                 
                fuente_derecho_agua: null,
                ejercicio_derecho: null,
                caudal_anual_promedio_ltrs_seg: null,
                caudal_ecologico_promedio_ltrs_seg: null,
                volumen_m3: null,
                radio_mtrs: null,
                profundidad_mtrs: null,
                nombre_acuifero_sector_hidrogeologico: null,
                nombre_shac: null,
                definicion_derecho_agua: null,
                tipo_asignacion_ssr: null,
                detalles_convenio_gestion: null,
                geometria_derechos_aguas: null                             
            }, 
            file_geometria_da:null,
            id_da: null,
            messageError: null,  
            geometria_da_old: null,         
            loader_section_da: false,
            items_tipo_da: [
                { text: 'CONSUNTIVO', value: 'CONSUNTIVO' },
                { text: 'NO CONSUNTIVO', value: 'NO CONSUNTIVO' }              
            ],
            items_naturaleza_agua: [
                { text: 'SUBTERRANEA', value: 'SUBTERRANEA' },
                { text: 'SUPERFICIAL', value: 'SUPERFICIAL' }              
            ],
             items_clasificacion_agua: [
                { text: 'ACUIFERO', value: 'ACUIFERO' },
                { text: 'ARROYO', value: 'ARROYO' },
                { text: 'RIO / ESTERO', value: 'RIO / ESTERO' },
                { text: 'LAGO / LAGUNA', value: 'LAGO / LAGUNA' },
                { text: 'VERTIENTE', value: 'VERTIENTE' }                    
            ],
             items_ejercicio_da: [
                { text: 'EVENTUAL Y CONTINUO', value: 'EVENTUAL Y CONTINUO' },
                { text: 'EVENTUAL Y DISCONTINUO', value: 'EVENTUAL Y DISCONTINUO' },   
                { text: 'PERMANENTE Y ALTERNADO', value: 'PERMANENTE Y ALTERNADO' },
                { text: 'PERMANENTE Y CONTINUO', value: 'PERMANENTE Y CONTINUO' },
                { text: 'PERMANENTE Y DISCONTINUO', value: 'PERMANENTE Y DISCONTINUO' }                         
            ],
            items_definicion_da:[
                { text: 'DEFINITIVO', value: 'DEFINITIVO' },
                { text: 'PROVISIONAL', value: 'PROVISIONAL' }                    
            ],
             items_tipo_asignacion_ssr:[
                { text: 'SSR EN FUNCIONAMIENTO', value: 'SSR EN FUNCIONAMIENTO' },
                { text: 'SSR NUEVA INSTALACION', value: 'SSR NUEVA INSTALACION' }                         
            ],
             breadcrumbs_items: [
                { text: 'SSR', component: 'OptVer', disabled: false },  
                { text: 'Nuevo componente', component: 'ListadoComps', disabled: false },  
                { text: 'Derecho de agua ', component: 'FormDA', disabled: true },        
            ], 
            dialogR: false, 
            dialogTR: false, 
            nombre_ssr_state: true,              
            hint: "Sólo admite formatos .gpx, .kml y .zip (que comprime un shapefile)",
            acceptedFormats: ".zip,.kml,.gpx",           
            loader_data: null, 
            cedeus_admin: false,
            back_component: 'ListadoComps',        
        }
    },
    mounted(){
        console.log('COMPONENTE DERECHO AGUAS')   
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
        
        if(this.$store.state.component.tipo_da === 'sub'){
            this.breadcrumbs_items[2].text = 'Derecho de agua subterráneo';
        }
        else{
             this.breadcrumbs_items[2].text = 'Derecho de agua superficial';
        }

        // this.loadIden(this.currentSSR);
        if(this.currentSSR && this.currentID){   
              if(this.$store.state.component.tab_actived && this.$store.state.component.tab_actived === 'da-edit'){
                this.breadcrumbs_items = [];
                this.breadcrumbs_items.push(                    
                    { text: this.currentSSR, component: 'OptVer', disabled: false }, 
                    { text: 'Editar componente: Derecho de agua', component: 'FormDA', disabled: true }
                )
                if(this.$store.state.component.tipo_da === 'sub'){
                    this.breadcrumbs_items[1].text = 'Editar componente: Derecho de agua subterráneo';
                }
                else{
                    this.breadcrumbs_items[1].text = 'Editar componente: Derecho de agua superficial';
                }
               this.back_component = 'OptVer';
            }                 
            this.loadDA();           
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
        showDatePickerTR() {           
            this.dialogTR = true;
        },
        closeDatePickerTR() {
            this.dialogTR = false;            
        },
        cleanDateTR(){
            this.derechos_agua.toma_razon = null;
            this.closeDatePickerTR();
        },  
         showDatePickerR() {           
            this.dialogR = true;
        },
        closeDatePickerR() {
            this.dialogR = false;            
        },
        cleanDateR(){
            this.derechos_agua.fecha_resolucion = null;
            this.closeDatePickerR();
        },    
        convertUpperDA(propiedad){
            let inputValue = this.derechos_agua[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.derechos_agua[propiedad] = inputValue;  
        },              
        clean(institucion){           
            switch(institucion){                              
                case 'GORE':                       
                    this.file_geometria_da = null;
                    break;
                case 'DGA':
                    this.derechos_agua.nombre_ssr = null;
                    this.derechos_agua.codigo_expediente = null;
                    this.derechos_agua.numero_solicitud = null;                      
                    this.derechos_agua.nombre_solicitante = null;
                    this.derechos_agua.unidad_resolucion_oficio_cbr = null;
                    this.derechos_agua.fecha_resolucion = null;
                    this.derechos_agua.numero_resolucion = null;
                    this.derechos_agua.toma_razon = null;
                    this.derechos_agua.tipo_uso_derecho_agua = null;
                    this.derechos_agua.tipo_derecho_agua = null;
                    this.derechos_agua.tipo_fuente = null;
                    this.derechos_agua.cuenca = null;
                    this.derechos_agua.subcuenca = null;
                    this.derechos_agua.sub_subcuenca = null;                         
                    this.derechos_agua.fuente_derecho_agua = null;
                    this.derechos_agua.ejercicio_derecho = null;
                    this.derechos_agua.caudal_anual_promedio_ltrs_seg = null;
                    this.derechos_agua.caudal_ecologico_promedio_ltrs_seg = null;
                    this.derechos_agua.volumen_m3 = null;
                    this.derechos_agua.radio_mtrs = null;
                    this.derechos_agua.profundidad_mtrs = null;
                    this.derechos_agua.radio_mtrs = null;
                    this.derechos_agua.nombre_acuifero_sector_hidrogeologico = null;
                    this.derechos_agua.nombre_shac = null; 
                    this.derechos_agua.definicion_derecho_agua = null;    
                    this.derechos_agua.tipo_asignacion_ssr = null;     
                    this.derechos_agua.detalles_convenio_gestion = null;                      
                    this.file_geometria_da = null;
                    break;
                default:
                    this.derechos_agua.nombre_ssr = null;
                    this.derechos_agua.codigo_expediente = null;
                    this.derechos_agua.numero_solicitud = null;                      
                    this.derechos_agua.nombre_solicitante = null;
                    this.derechos_agua.unidad_resolucion_oficio_cbr = null;
                    this.derechos_agua.fecha_resolucion = null;
                    this.derechos_agua.numero_resolucion = null;
                    this.derechos_agua.toma_razon = null;
                    this.derechos_agua.tipo_uso_derecho_agua = null;
                    this.derechos_agua.tipo_derecho_agua = null;
                    this.derechos_agua.tipo_fuente = null;
                    this.derechos_agua.cuenca = null;
                    this.derechos_agua.subcuenca = null;
                    this.derechos_agua.sub_subcuenca = null;                         
                    this.derechos_agua.fuente_derecho_agua = null;
                    this.derechos_agua.ejercicio_derecho = null;
                    this.derechos_agua.caudal_anual_promedio_ltrs_seg = null;
                    this.derechos_agua.caudal_ecologico_promedio_ltrs_seg = null;
                    this.derechos_agua.volumen_m3 = null;
                    this.derechos_agua.radio_mtrs = null;
                    this.derechos_agua.profundidad_mtrs = null;
                    this.derechos_agua.radio_mtrs = null;
                    this.derechos_agua.nombre_acuifero_sector_hidrogeologico = null;
                    this.derechos_agua.nombre_shac = null; 
                    this.derechos_agua.definicion_derecho_agua = null;    
                    this.derechos_agua.tipo_asignacion_ssr = null;  
                    this.derechos_agua.detalles_convenio_gestion = null;  
                    this.derechos_agua.geometria_derechos_aguas = null;     
                    this.file_geometria_da = null;
                    break;   
            }                 
        },
        validarFormulario(institucion){
            switch(institucion){                              
                case 'DGA':
                    return this.derechos_agua.cuenca && this.derechos_agua.tipo_derecho_agua && this.derechos_agua.tipo_fuente && this.derechos_agua.numero_resolucion  && this.file_geometria_da;
                    break;                  
                default:             
                    return this.derechos_agua.cuenca && this.derechos_agua.tipo_derecho_agua && this.derechos_agua.tipo_fuente && this.derechos_agua.numero_resolucion;
                    break;
            }
        },   
        eliminarGeom(){
            this.derechos_agua.geometria_derechos_aguas = null;
        },                   
        async loadDA(){    
            this.loader_data = true;        
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("deragua/" + this.currentID + "/", header)
                    .then((response) => {                              
                            var resp_da = response.data;                            
                            this.id_da = resp_da.id;                                                                       
                            this.derechos_agua.codigo_id_ssr_da = resp_da.codigo_id_ssr_da;
                            this.derechos_agua.codigo_expediente = resp_da.codigo_expediente; 
                            this.derechos_agua.numero_solicitud = resp_da.numero_solicitud;                          
                            this.derechos_agua.nombre_ssr = resp_da.nombre_ssr; 
                            this.derechos_agua.nombre_solicitante = resp_da.nombre_solicitante;
                            this.derechos_agua.unidad_resolucion_oficio_cbr = resp_da.unidad_resolucion_oficio_cbr;
                            this.derechos_agua.fecha_resolucion = resp_da.fecha_resolucion;
                            this.derechos_agua.numero_resolucion = resp_da.numero_resolucion;
                            this.derechos_agua.toma_razon = resp_da.toma_razon;
                            this.derechos_agua.tipo_uso_derecho_agua = resp_da.tipo_uso_derecho_agua;
                            this.derechos_agua.tipo_derecho_agua = resp_da.tipo_derecho_agua;
                            this.derechos_agua.tipo_fuente = resp_da.tipo_fuente;
                            this.derechos_agua.cuenca = resp_da.cuenca; 
                            this.derechos_agua.subcuenca = resp_da.subcuenca; 
                            this.derechos_agua.sub_subcuenca = resp_da.sub_subcuenca;                           
                            this.derechos_agua.fuente_derecho_agua = resp_da.fuente_derecho_agua; 
                            this.derechos_agua.ejercicio_derecho = resp_da.ejercicio_derecho; 
                            this.derechos_agua.caudal_anual_promedio_ltrs_seg = resp_da.caudal_anual_promedio_ltrs_seg;
                            this.derechos_agua.caudal_ecologico_promedio_ltrs_seg = resp_da.caudal_ecologico_promedio_ltrs_seg; 
                            this.derechos_agua.volumen_m3 = resp_da.volumen_m3; 
                            this.derechos_agua.radio_mtrs = resp_da.radio_mtrs; 
                            this.derechos_agua.profundidad_mtrs = resp_da.profundidad_mtrs; 
                            this.derechos_agua.nombre_acuifero_sector_hidrogeologico = resp_da.nombre_acuifero_sector_hidrogeologico; 
                            this.derechos_agua.nombre_shac = resp_da.nombre_shac; 
                            this.derechos_agua.definicion_derecho_agua = resp_da.definicion_derecho_agua;
                            this.derechos_agua.tipo_asignacion_ssr = resp_da.tipo_asignacion_ssr;
                            this.derechos_agua.detalles_convenio_gestion = resp_da.detalles_convenio_gestion;  

                            this.derechos_agua.geometria_derechos_aguas = resp_da.geometria_derechos_aguas;  
                            this.geometria_derechos_aguas_old = resp_da.geometria_derechos_aguas;  
                            
                            this.loader_data = false;
                    })
                    .catch(error => {
                        this.loader_data = false;
                        console.log('error Derechos de Agua')
                    })      
                }
        },
        async evalSectionDA(institucion, opt){            
            var validationError = [];           
            this.loader_section_da = true;

            switch(institucion){               
                case 'GORE':
                    if(!this.file_geometria_da){validationError.push('Geometría requerida');}                     
                    break;               
                case 'DGA':
                    if(!this.derechos_agua.cuenca){validationError.push('Cuenca requerida');}
                    if(!this.derechos_agua.tipo_derecho_agua){validationError.push('Tipo de derecho del agua requerido');}
                    if(!this.derechos_agua.tipo_fuente){validationError.push('Tipo de fuente del agua requerida');}
                    if(!this.derechos_agua.numero_resolucion){validationError.push('Número de resolución requerido');}
                    if(!this.file_geometria_da){validationError.push('Geometría requerida');}    
                    break;                
                default:
                    if(!this.derechos_agua.cuenca){validationError.push('Cuenca requerida');}
                    if(!this.derechos_agua.tipo_derecho_agua){validationError.push('Tipo de derecho del agua requerido');}
                    if(!this.derechos_agua.tipo_fuente){validationError.push('Tipo de fuente del agua requerida');}
                    if(!this.derechos_agua.numero_resolucion){validationError.push('Número de resolución requerido');}
                    if(!this.file_geometria_da){validationError.push('Geometría requerida');} 
                    break;
                }        
                          
            if(opt === 'i'){   
                var id_new_ssr = this.currentSSR;
                this.saveSectionDA(id_new_ssr,validationError);                
            }
            else{ 
                this.editSectionDA(validationError);                    
            }            
        }, 
        async saveSectionDA(id_new_ssr, v_errores){
            var validationError = v_errores;
            this.derechos_agua.codigo_id_ssr_da = id_new_ssr;
            this.messageError =  ""; 
            
            if(validationError.length === 0){                      
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }
                
                if(this.derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'){
                    this.derechos_agua.cuenca = null;
                }

                let respDA = await this.$axios.post('deragua/',this.derechos_agua, header)
                if(respDA.status === 200 || respDA.status === 201){                                
                    if(this.file_geometria_da){
                        let new_ssr = this.derechos_agua.codigo_id_ssr_da;
                        let api_req = '';
                        let filename_da = (this.file_geometria_da.name).toLowerCase();

                        if(filename_da.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                        else if(filename_da.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; }
                        else if(filename_da.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; } 
                        
                        let formData = new FormData();  
                        formData.append('id', new_ssr)  
                        formData.append('geometria_ssr', this.file_geometria_da);  
                        formData.append('model', 'derechos_agua');   
                        
                        let respGeomDA = await this.$axios.post(api_req, formData, header)
                        if(respGeomDA.data.status === 'success'){                           
                            this.loader_section_da = false;
                            this.goComponent(this.back_component);                                  
                        }
                        else{                            
                            this.loader_section_da = false;
                            this.$toast.error('Ha ocurrido un error al guardar la geometría de Derechos de Agua')                           
                        }
                       
                    }  
                    else{
                        this.loader_section_da = false;
                        this.goComponent(this.back_component);                         
                    } 
                }
                else{                    
                    this.loader_section_da = false;
                    this.$toast.error('Ha ocurrido un error al guardar Derechos de Agua')                  
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                              
                
                this.loader_section_da = false;
                this.$toast.error(this.messageError)
            } 
        },
        async editSectionDA(v_errores){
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
                        if(this.geometria_derechos_aguas_old === this.derechos_agua.geometria_derechos_aguas){
                            delete this.derechos_agua['geometria_derechos_aguas']
                        } 
                        if(this.derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'){
                            this.derechos_agua.cuenca = null;
                        }
                        let respEditDA = await this.$axios.put('deragua/'+this.id_da+'/',this.derechos_agua, header)
                        if(respEditDA.status === 200){
                            if(this.file_geometria_da){  
                                let api_req = '';
                                let filename_da = (this.file_geometria_da.name).toLowerCase();

                                if(filename_da.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                                else if(filename_da.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; }
                                else if(filename_da.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; } 
                                
                                let formData = new FormData();  
                                formData.append('id', this.currentSSR)  
                                formData.append('geometria_ssr', this.file_geometria_da);  
                                formData.append('model', 'derechos_agua');

                                let respGeomDA = await this.$axios.post(api_req, formData, header)
                                if(respGeomDA.data.status === 'success'){                                   
                                    this.loader_section_da = false;
                                    this.goComponent(this.back_component);   
                                }
                                else{                                   
                                    this.loader_section_da = false;
                                    this.$toast.error('Ha ocurrido un error al actualizar la geometría de Derechos de Agua');                                                                      
                                }                                                            
                            }
                            else{                               
                                this.loader_section_da = false;
                                this.goComponent(this.back_component);
                            }
                        }
                        else{                           
                            this.loader_section_da = false;
                            this.$toast.error('Ha ocurrido un error al actualizar Derechos de Agua') 
                        }
                    }
                    else{
                        this.saveSectionDA(this.currentSSR,v_errores);
                    }
                }
                catch(error){                  
                    this.loader_section_da = false;                                  
                    this.$toast.error('Ha ocurrido un error al actualizar Derechos de Agua')
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                               
                
                this.loader_section_da = false;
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
    transform: translateX(-16.5%) translateY(-24px) scale(0.75);
}

.label-fix-4::v-deep .v-label--active{
    transform: translateX(-15%) translateY(-24px) scale(0.75);
}

.label-fix-5::v-deep .v-label--active{
    transform: translateX(-14.5%) translateY(-24px) scale(0.75);
}
</style>
