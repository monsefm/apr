<template>
    <div>   
        <v-container class="rep-container" fluid>
            <v-row>
                <v-col cols=12 class="col-style"><h1 class="rep-title">Reporte SSR "{{nombreSSR}}", Código {{currentSSR}}</h1>           
                    <hr class="rep-hr">
                </v-col>
                <v-col cols=12 class="col-style"><h2 class="rep-title-section">Caracterización</h2></v-col>               
                <v-col cols=12 class="col-style">
                    <h3 class="rep-title-table">Identificación</h3>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                            <th class="text-left">Rut</th>
                            <th class="text-left" >Tipo SSR</th>
                            <th class="text-left">Resolución Sanitaria</th>
                            <th class="text-left">Tipología de asentamiento</th>
                        </tr> 
                        <tr
                        v-if="iden_items.length > 0"
                        v-for="iden in iden_items"
                        :key="iden.id"
                        >
                            <td>{{ iden.rut }}</td>
                            <td>{{ iden.tipo_ssr }}</td>
                            <td>{{ iden.resolucion }}</td>
                            <td>{{ iden.tipologia }}</td>
                        </tr>                        
                        <tr v-if="iden_items.length === 0"><td class="rep-table-nodata" colspan=4>Sin datos</td></tr>                       
                    </table>                     
                </v-col>
                <v-col cols=12 class="col-style">
                    <h3 class="rep-title-table">Ubicación</h3>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                            <th class="text-left">Provincia</th>
                            <th class="text-left">Comuna</th>
                            <th class="text-left">Localidad</th>
                            <th class="text-left">Entidad Rural</th>
                        </tr> 
                        <tr
                            v-if="loc_items.length > 0"
                            v-for="loc in loc_items"
                            :key="loc.id"
                            >
                            <td>{{ loc.provincia }}</td>
                            <td>{{ loc.comuna }}</td>
                            <td>{{ loc.localidad }}</td>
                            <td>{{ loc.entidad_rural }}</td>
                        </tr>
                        <tr v-if="loc_items.length === 0"><td class="rep-table-nodata" colspan=4>Sin datos</td></tr>                       
                    </table>                      
                </v-col>
                <v-col cols=12 class="col-style">
                    <h3 class="rep-title-table">Administración</h3>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                            <th class="text-left">Situación de la Administración</th>
                            <th class="text-left">Mail</th>
                            <th class="text-left">Nombre Contacto</th>
                            <th class="text-left">Teléfono Contacto</th>
                        </tr> 
                        <tr
                            v-if="adm_items.length > 0"
                            v-for="adm in adm_items"
                            :key="adm.id"
                            >
                            <td>{{ adm.situacion }}</td>
                            <td>{{ adm.mail_contacto }}</td>
                            <td>{{ adm.nombre_contacto }}</td>
                            <td>{{ adm.fono_contacto }}</td>
                        </tr>
                        <tr v-if="adm_items.length === 0"><td class="rep-table-nodata" colspan=4>Sin datos</td></tr>                       
                    </table>                    
                </v-col> 
                <v-col cols=12 class="col-style">
                    <h3 class="rep-title-table">Población Atendida</h3>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                            <th class="text-left">N° de Arranques</th>
                            <th class="text-left">N° Habitantes Abastecidos</th>
                            <th class="text-left">N° Centros de Educación</th>
                            <th class="text-left">N° Centros de Salud</th>
                        </tr> 
                        <tr key='pa0' v-if="pa_items.length > 0">
                            <td>{{ pa_items[0].n_arranques }}</td>
                            <td>{{ pa_items[0].n_habitantes_abastecidos }}</td>
                            <td>{{ pa_items[0].educacion }}</td>
                            <td>{{ pa_items[0].salud }}</td>
                        </tr>
                        <tr v-if="pa_items.length === 0"><td class="rep-table-nodata" colspan=4>Sin datos</td></tr>      
                        <tr key='pa1' v-if="pa_items.length > 0">
                            <td class="text-left td-style">N° Equip. de Bomberos</td>
                            <td class="text-left td-style">N° Equip. de Carabineros</td>
                            <td class="text-left td-style">N° Equip. de Comunitarios</td>
                            <td class="text-left td-style">N° Equipamientos Totales</td>
                        </tr>
                        <tr key='pa2' v-if="pa_items.length > 0">
                            <td>{{ pa_items[0].bomberos }}</td>
                            <td>{{ pa_items[0].carabineros }}</td>
                            <td>{{ pa_items[0].comunitarios }}</td>
                            <td>{{ pa_items[0].e_totales }}</td>
                        </tr>
                        <tr v-if="pa_items.length === 0"><td class="rep-table-nodata" colspan=4>Sin datos</td></tr>                        
                    </table>                     
                    <hr class="rep-hr">
                </v-col>                
                <v-col cols=12 class="col-style">
                    <h2 class="rep-title-section">Derechos de Agua</h2>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                             <th class="text-left">N° de Resolución</th>       
                        </tr> 
                        <tr v-if="comp_derechoagua.length > 0"
                            v-for="da in comp_derechoagua"
                            :key="da.id"
                            class="table-body-da"
                            >
                            <td>{{ da.numero_resolucion }}</td>                        
                            </tr>                         
                        <tr v-if="comp_derechoagua.length=== 0"><td class="rep-table-nodata">Sin datos</td></tr>                    
                    </table>   
                    <hr class="rep-hr">
                </v-col>
                <v-col cols=12 class="col-style"><h2 class="rep-title-section">Infraestructura</h2></v-col>
                <v-col cols=12 class="col-style">
                    <h3 class="rep-title-table">Captación</h3>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                            <th class="text-left">Tipo</th>
                            <th class="text-left">Caudal (Lt/s)</th>
                            <th class="text-left">Cota (msnm)</th>        
                        </tr> 
                        <tr
                            class="table-body-cap"
                            v-if="comp_captacion.length > 0"
                            v-for="cap in comp_captacion"
                            :key="cap.id"
                            >
                                <td>{{ cap.tipo_captacion }}</td>
                                <td>{{ cap.caudal_l_s }}</td>
                                <td>{{ cap.cota_msnm }}</td>                            
                        </tr>  
                        <tr v-if="comp_captacion.length=== 0"><td class="rep-table-nodata" colspan=3>Sin datos</td></tr>                 
                    </table>                      
                </v-col>
                <v-col cols=12 class="col-style">
                    <h3 class="rep-title-table">Almacenamiento</h3>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                            <th class="text-left">Tipo de Estanque</th>
                            <th class="text-left">Material Estanque</th>
                            <th class="text-left">Altura Sobre Terreno</th> 
                            <th class="text-left">Volumen (M³)</th>      
                        </tr> 
                        <tr
                            v-if="comp_almacenamiento.length > 0"
                            v-for="alm in comp_almacenamiento"
                            :key="alm.id"
                            >
                                <td>{{ alm.tipo_estanque }}</td>
                                <td>{{ alm.material_estanque }}</td>
                                <td>{{ alm.altura_mtrs }}</td>      
                                <td>{{ alm.volumen_m3 }}</td>                        
                        </tr>  
                        <tr v-if="comp_almacenamiento.length=== 0"><td class="rep-table-nodata" colspan=4>Sin datos</td></tr>            
                    </table>
                </v-col>                
                <v-col cols=6 class="col-style col-double-de">
                    <h3 class="rep-title-table">Redes</h3>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                            <th class="text-left">Material Red</th>
                            <th class="text-left">Longitud (Mt)</th>         
                        </tr> 
                        <tr
                            v-if="comp_redes.length > 0"
                            v-for="red in comp_redes"
                            :key="red.id"
                            class="table-body-col2"
                            >                             
                                <td>{{ red.material_red }}</td>
                                <td>{{ red.longitud_mtrs }}</td>                                                 
                        </tr>                                     
                        <tr v-if="comp_redes.length === 0"><td class="rep-table-nodata" colspan=2>Sin datos</td></tr>     
                    </table>                    
                </v-col>
                <v-col cols=6 class="col-style col-double-iz">
                    <h3 class="rep-title-table">Planta de Tratamiento de Aguas Residuales</h3>
                    <table class="rep-table-new rep-spacer" width=100%>                        
                        <tr >
                            <th class="text-left">Nombre</th>
                            <th class="text-left">Tecnología del Sistema</th>          
                        </tr> 
                        <tr
                            v-if="comp_ptas.length > 0"
                            v-for="pta in comp_ptas"
                            :key="pta.id"
                            class="table-body-col2"
                            >                             
                                <td>{{ pta.nombre_pta }}</td>
                                <td>{{ pta.tecnologia_tratamiento }}</td>                                                 
                        </tr>  
                        <tr v-if="comp_ptas.length=== 0"><td class="rep-table-nodata" colspan=2>Sin datos</td></tr>
                    </table> 
                </v-col>
            </v-row>  
        </v-container>
    </div>
</template>

<script>
export default { 
     props:{        
        currentSSR:{type:String, default:null},
        currentProyect: {type:Number, default:null},  
        nombreSSR:{type: String, default:null}     
    },
    data(){
        return{           
                     
            iden_items: [],   
            proy_items: [], 
            adm_items: [],
            pa_items: [],
            loc_items: [],        
            comp_captacion: [],
            comp_almacenamiento: [],    
            comp_redes: [],
            comp_ptas: [],
            comp_derechoagua: [], 
            comp_inversion: [],
        }
    },     
    methods:{      
       async loadIden(ssr){           
            this.iden_items = [];
            let header = {
                headers : {
                'Authorization': this.$auth.$storage._state["_token.local"]
                }
            }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("identificacion/" + ssr +"/", header)
                    .then((response) => { 
                            this.iden_items.push(
                                {
                                    id: (response.data.codigo_ssr)?response.data.codigo_ssr:'-- o --',
                                    rut: (response.data.rut)?response.data.rut:'-- o --',
                                    tipo_ssr: (response.data.tipo_ssr)?response.data.tipo_ssr:'-- o --',
                                    resolucion: (response.data.resolucion)?response.data.resolucion:'-- o --',
                                    tipologia: (response.data.tipologia_asentamiento)?response.data.tipologia_asentamiento:'-- o --'                                                          
                                }
                            )                            
                                                
                            // this.currentSSR = response.data.codigo_ssr; 
                            // this.identificacion.codigo_ssr = response.data.codigo_ssr; 
                            // this.identificacion.codigo_siapr =response.data.codigo_siapr;                            
                            // this.identificacion.nombre_sistema = (response.data.nombre_sistema)?response.data.nombre_sistema.toUpperCase():response.data.nombre_sistema; 
                            // this.identificacion.rut = response.data.rut; 
                            // this.identificacion.tipo_ssr = response.data.tipo_ssr; 
                            // this.identificacion.año_inicio = response.data.año_inicio; 
                            // this.identificacion.numero_resolucion_sanitaria_funcionamiento = response.data.numero_resolucion_sanitaria_funcionamiento;                            
                            // this.identificacion.resolucion = response.data.resolucion;  
                            // this.identificacion.clasificacion_ssr = response.data.clasificacion_ssr;                             
                            // this.identificacion.tipologia_asentamiento = response.data.tipologia_asentamiento; 
                            // this.identificacion.numero_resolucion_proyecto = response.data.numero_resolucion_proyecto;
                            // this.identificacion.numero_resolucion_renovacion = response.data.numero_resolucion_renovacion;  
                          
                    });      
                }
        },
        async loadLoc(ssr){            
            this.loc_items = [];
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("localizacion/" + ssr + "/", header)
                    .then((response) => {  
                        this.loc_items.push(
                            {
                                id: (response.data.id)?response.data.id:'-- o --',
                                provincia: (response.data.provincia)?response.data.provincia:'-- o --',
                                comuna: (response.data.comuna)?response.data.comuna:'-- o --',
                                localidad: (response.data.localidad)?response.data.localidad:'-- o --',
                                entidad_rural: (response.data.entidad_rural)?response.data.entidad_rural:'-- o --'                                                                                      
                            }
                        ) 
                            // var resp_loc = response.data;                              
                            // this.localizacion.id = resp_loc.id;
                            // this.localizacion.codigo_id_ssr_localiz = resp_loc.codigo_id_ssr_localiz;
                            // this.localizacion.codigo_region = resp_loc.codigo_region;
                            // this.localizacion.region = resp_loc.region;
                            // this.localizacion.codigo_provincia = resp_loc.codigo_provincia;
                            // this.localizacion.provincia = resp_loc.provincia;
                            // this.localizacion.codigo_comuna = resp_loc.codigo_comuna;
                            // this.localizacion.comuna = resp_loc.comuna;
                            // this.localizacion.codigo_localidad = resp_loc.codigo_localidad;
                            // this.localizacion.localidad = resp_loc.localidad;
                            // this.localizacion.codigo_entidad_rural = resp_loc.codigo_entidad_rural;
                            // this.localizacion.entidad_rural = resp_loc.entidad_rural;
                           
                                                      
                    })
                    .catch(error =>{
                        console.log('error Localizacion')                     
                    })    
                }
        },
        async loadAdm(ssr){           
            this.adm_items = [];
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("administracion/?ssr=" + ssr, header)
                    .then((response) => {                          
                        var resp_adm = response.data[0];                        
                        this.adm_items.push(
                            {
                                id: (resp_adm.id)?resp_adm.id:'-- o --',
                                situacion: (resp_adm.situacion_administracion)?resp_adm.situacion_administracion:'-- o --',
                                mail_contacto: (resp_adm.mail)?resp_adm.mail:'-- o --',
                                nombre_contacto: (resp_adm.nombre_contacto)?resp_adm.nombre_contacto:'-- o --',
                                fono_contacto: (resp_adm.telefono_contacto)?resp_adm.telefono_contacto:'-- o --'                                                                                      
                            }
                        ) 
                            // var resp_adm = response.data[0]; 
                            // this.id_adm = resp_adm.id;
                            // this.administracion.codigo_id_ssr_admin = resp_adm.codigo_id_ssr_admin;
                            // this.administracion.situacion_administracion = resp_adm.situacion_administracion;                        
                            // this.administracion.tipo_operador = resp_adm.tipo_operador;  
                            // this.administracion.tipo_fondo_financiamiento = resp_adm.tipo_fondo_financiamiento; 
                            // this.administracion.nombre_contacto = (resp_adm.nombre_contacto)?resp_adm.nombre_contacto.toUpperCase():resp_adm.nombre_contacto; 
                            // this.administracion.mail = (resp_adm.mail)?resp_adm.mail.toUpperCase():resp_adm.mail;                            
                            // this.administracion.cargo_contacto = resp_adm.cargo_contacto; 
                            // this.administracion.telefono_contacto = resp_adm.telefono_contacto;                             
                            // this.administracion.entidades_financiadoras = resp_adm.entidades_financiadoras;                          
                                                      
                    })
                    .catch(error =>{
                        console.log('error Administración')                     
                    })    
                }
        },
        async loadPA(ssr){
            this.pa_items = [];
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("pobatendida/?ssr=" + ssr, header)
                    .then((response) => {  

                            var resp_pa = response.data[0];   

                            this.pa_items.push(
                                {
                                    id: (resp_pa.id)?resp_pa.id:'-- o --',
                                    n_arranques: (resp_pa.numero_arranques)?resp_pa.numero_arranques:'-- o --',
                                    n_habitantes_abastecidos: (resp_pa.numero_habitantes_abastecidos)?resp_pa.numero_habitantes_abastecidos:'-- o --',
                                    educacion: (resp_pa.cantidad_centros_educacion_beneficiarios)?resp_pa.cantidad_centros_educacion_beneficiarios:'-- o --',
                                    salud: (resp_pa.cantidad_centros_salud_beneficiarios)?resp_pa.cantidad_centros_salud_beneficiarios:'-- o --',
                                    bomberos: (resp_pa.cantidad_equipamientos_bomberos_beneficiarios)?resp_pa.cantidad_equipamientos_bomberos_beneficiarios:'-- o --',
                                    carabineros: (resp_pa.cantidad_equipamientos_carabineros_beneficiarios)?resp_pa.cantidad_equipamientos_carabineros_beneficiarios:'-- o --',
                                    comunitarios: (resp_pa.cantidad_equipamientos_comunitarios_beneficiarios)?resp_pa.cantidad_equipamientos_comunitarios_beneficiarios:'-- o --',
                                    e_totales: (resp_pa.numero_equipamientos_totales)?resp_pa.numero_equipamientos_totales:'-- o --'                                                                                       
                                }
                            )
                            
                            // this.poblacion_atendida.codigo_id_ssr_pob_atendida = resp_pa.codigo_id_ssr_pob_atendida;
                            // this.poblacion_atendida.numero_arranques = resp_pa.numero_arranques; 
                            // this.poblacion_atendida.numero_habitantes_abastecidos = resp_pa.numero_habitantes_abastecidos; 
                            // this.info_pa = (this.poblacion_atendida.numero_arranques)?'(Número de arranques al período de Evaluación * 3.1)':'';
                            // this.poblacion_atendida.cantidad_centros_educacion_beneficiarios = resp_pa.cantidad_centros_educacion_beneficiarios; 
                            // this.poblacion_atendida.cantidad_centros_salud_beneficiarios = resp_pa.cantidad_centros_salud_beneficiarios; 
                            // this.poblacion_atendida.cantidad_equipamientos_bomberos_beneficiarios = resp_pa.cantidad_equipamientos_bomberos_beneficiarios; 
                            // this.poblacion_atendida.cantidad_equipamientos_carabineros_beneficiarios = resp_pa.cantidad_equipamientos_carabineros_beneficiarios; 
                            // this.poblacion_atendida.numero_equipamientos_totales = resp_pa.numero_equipamientos_totales;
                            // this.poblacion_atendida.cantidad_equipamientos_comunitarios_beneficiarios = resp_pa.cantidad_equipamientos_comunitarios_beneficiarios;
                            // this.poblacion_atendida.geometria_ssr = resp_pa.geometria_ssr;                            
                    })
                    .catch(error =>{
                        console.log('error Poblacion atendida')                     
                    })    
                }
        },
        async loadDA(ssr){
           this.comp_derechoagua = [];
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("deragua/?ssr=" + ssr, header)
                    .then((response) => {  
                        response.data.forEach(item => {                            
                                this.comp_derechoagua.push(
                                    {
                                        id: (item.id)?item.id:'-- o --',
                                        codigo_expediente: (item.codigo_expediente)?item.codigo_expediente:'-- o --', 
                                        numero_solicitud: (item.numero_solicitud)?item.numero_solicitud:'-- o --',
                                        provincia: (item.provincia)?item.provincia:'-- o --', 
                                        comuna: (item.comuna)?item.comuna:'-- o --', 
                                        localidad: (item.localidad)?item.localidad:'-- o --', 
                                        nombre_ssr: (item.nombre_ssr)?item.nombre_ssr:'-- o --', 
                                        nombre_solicitante: (item.nombre_solicitante)?item.nombre_solicitante:'-- o --',
                                        unidad_resolucion_oficio_cbr: (item.unidad_resolucion_oficio_cbr)?item.unidad_resolucion_oficio_cbr:'-- o --',
                                        fecha_resolucion: (item.fecha_resolucion)?item.fecha_resolucion:'-- o --',
                                        numero_resolucion: (item.numero_resolucion)?item.numero_resolucion:'-- o --',
                                        toma_razon: (item.toma_razon)?item.toma_razon:'-- o --',
                                        tipo_uso_derecho_agua: (item.tipo_uso_derecho_agua)?item.tipo_uso_derecho_agua:'-- o --',
                                        tipo_derecho_agua: (item.tipo_derecho_agua)?item.tipo_derecho_agua:'-- o --',
                                        tipo_fuente: (item.tipo_fuente)?item.tipo_fuente:'-- o --',
                                        cuenca: (item.cuenca)?item.cuenca:'-- o --', 
                                        subcuenca: (item.subcuenca)?item.subcuenca:'-- o --', 
                                        sub_subcuenca: (item.sub_subcuenca)?item.sub_subcuenca:'-- o --',                           
                                        fuente_derecho_agua: (item.fuente_derecho_agua)?item.fuente_derecho_agua:'-- o --', 
                                        ejercicio_derecho: (item.ejercicio_derecho)?item.ejercicio_derecho:'-- o --', 
                                        caudal_anual_promedio_ltrs_seg: (item.caudal_anual_promedio_ltrs_seg)?item.caudal_anual_promedio_ltrs_seg:'-- o --',
                                        caudal_ecologico_promedio_ltrs_seg: (item.caudal_ecologico_promedio_ltrs_seg)?item.caudal_ecologico_promedio_ltrs_seg:'-- o --', 
                                        volumen_m3: (item.volumen_m3)?item.volumen_m3:'-- o --',
                                        radio_mtrs: (item.radio_mtrs)?item.radio_mtrs:'-- o --', 
                                        profundidad_mtrs: (item.profundidad_mtrs)?item.profundidad_mtrs:'-- o --',
                                        nombre_acuifero_sector_hidrogeologico: (item.nombre_acuifero_sector_hidrogeologico)?item.nombre_acuifero_sector_hidrogeologico:'-- o --', 
                                        nombre_shac: (item.nombre_shac)?item.nombre_shac:'-- o --', 
                                        definicion_derecho_agua: (item.definicion_derecho_agua)?item.definicion_derecho_agua:'-- o --',
                                        tipo_asignacion_ssr: (item.tipo_asignacion_ssr)?item.tipo_asignacion_ssr:'-- o --',
                                        detalles_convenio_gestion: (item.detalles_convenio_gestion)?item.detalles_convenio_gestion:'-- o --'                     
                                    }
                                )
                            }); 
                    })
                    .catch(error =>{
                        console.log('error Derecho de Agua')                      
                    })    
                } 
        },
        async loadCap(ssr){
            this.comp_captacion = [];
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                await this.$axios.get("captacion/?ssr=" + ssr, header)
                .then((response) => {                                          
                        response.data.forEach(item => {                            
                            this.comp_captacion.push(
                                {
                                    id: (item.id)?item.id:'-- o --',
                                    tipo_captacion: (item.tipo_captacion)?item.tipo_captacion:'-- o --',
                                    profundidad_mtrs: (item.profundidad_mtrs)?item.profundidad_mtrs:'-- o --',
                                    diametro_mtrs: (item.diametro_mtrs)?item.diametro_mtrs:'-- o --',
                                    caudal_l_s: (item.caudal_l_s)?parseFloat(item.caudal_l_s).toFixed(3):'-- o --',
                                    cota_msnm: (item.cota_msnm)?parseFloat(item.cota_msnm).toFixed(3):'-- o --',
                                    infraestructura_captacion: (item.infraestructura_captacion)?item.infraestructura_captacion:'-- o --',
                                    presurizadora: (item.presurizadora)?item.presurizadora:'-- o --',
                                    propiedad_terreno: (item.propiedad_terreno)?item.propiedad_terreno:'-- o --'                             
                                }
                            )
                        });
                })
                .catch(error => {
                    console.log('error Captación')
                })     
            }
        },
        async loadAlm(ssr){
           this.comp_almacenamiento = [];
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                await this.$axios.get("almacenamiento/?ssr=" + ssr, header)
                .then((response) => {                  
                    response.data.forEach(item => {                            
                        this.comp_almacenamiento.push(
                            {
                                id: (item.id)?item.id:'-- o --',                                                          
                                tipo_estanque: (item.tipo_estanque)?item.tipo_estanque:'-- o --',
                                material_estanque: (item.material_estanque)?item.material_estanque:'-- o --', 
                                altura_mtrs: (item.altura_mtrs)?item.altura_mtrs:'-- o --', 
                                volumen_m3: (item.volumen_m3)?item.volumen_m3:'-- o --',                            
                                cota_estanque_msnm: (item.cota_estanque_msnm)?item.cota_estanque_msnm:'-- o --', 
                                presurizadora: (item.presurizadora)?item.presurizadora:'-- o --', 
                                infraestructura_almacenamiento: (item.infraestructura_almacenamiento)?item.infraestructura_almacenamiento:'-- o --',
                                propiedad_terreno: (item.propiedad_terreno)?item.propiedad_terreno:'-- o --'                       
                            }
                        )
                    });                                     
                })
                .catch(error => {
                    console.log('error Almacenamiento')
                })   

            } 
        },
        async loadRed(ssr){
            this.comp_redes = [];
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {                
                await this.$axios.get("redes/?ssr=" + ssr, header)
                .then((response) => {
                        response.data.forEach(item => {                            
                        this.comp_redes.push(
                            {                                    
                                id: (item.id)?item.id:'-- o --',
                                tipo_red: (item.tipo_red)?item.tipo_red:'-- o --',
                                material_red:(item.material_red)?item.material_red:'-- o --', 
                                diametro_mm:(item.diametro_mm)?item.diametro_mm:'-- o --',                        
                                longitud_mtrs:(item.longitud_mtrs)?item.longitud_mtrs:'-- o --',
                                propiedad_terreno: (item.propiedad_terreno)?item.propiedad_terreno:'-- o --'                     
                            }
                        )                        
                    });           
                })
                .catch(error => {
                    console.log('error Redes')
                })    
            }
        },
        async loadPta(ssr){
            this.comp_ptas = [];
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {

                await this.$axios.get("ptas/?ssr=" + ssr, header)       
                .then((response) => {              
                    response.data.forEach(item => {                            
                        this.comp_ptas.push(
                            {                                    
                                id: (item.id)?item.id:'-- o --',                                          
                                nombre_pta: (item.nombre_pta)?item.nombre_pta:'-- o --',                            
                                provincia: (item.provincia)?item.provincia:'-- o --', 
                                comuna: (item.comuna)?item.comuna:'-- o --', 
                                localidad: (item.localidad)?item.localidad:'-- o --', 
                                propiedad: (item.propiedad)?item.propiedad:'-- o --',                             
                                rut: (item.rut)?item.rut:'-- o --', 
                                año_inicio: (item.año_inicio)?item.año_inicio:'-- o --', 
                                estado: (item.estado)?item.estado:'-- o --', 
                                etapa: (item.etapa)?item.etapa:'-- o --',                           
                                tecnologia_tratamiento: (item.tecnologia_tratamiento)?item.tecnologia_tratamiento:'-- o --', 
                                camino_acceso: (item.camino_acceso)?item.camino_acceso:'-- o --', 
                                rca: (item.rca)?item.rca:'-- o --', 
                                hab_diseño_proyecto: (item.hab_diseño_proyecto)?item.hab_diseño_proyecto:'-- o --',
                                hab_beneficiados: (item.hab_beneficiados)?item.hab_beneficiados:'-- o --', 
                                resol_sanitaria: (item.resol_sanitaria)?item.resol_sanitaria:'-- o --', 
                                sumario_sanitario: (item.sumario_sanitario)?item.sumario_sanitario:'-- o --',                           
                                lugar_efluente: (item.lugar_efluente)?item.lugar_efluente:'-- o --', 
                                cantidad_descargada_m3_dia: (item.cantidad_descargada_m3_dia)?item.cantidad_descargada_m3_dia:'-- o --', 
                                usuarios_pagan_tarifa: (item.usuarios_pagan_tarifa)?item.usuarios_pagan_tarifa:'-- o --',  
                                punto_descarga: (item.punto_descarga)?item.punto_descarga:'-- o --',  
                                numero_peas: (item.numero_peas)?item.numero_peas:'-- o --',  
                                numero_rca: (item.numero_rca)?item.numero_rca:'-- o --', 
                                numero_resolucion_sanitaria: (item.numero_resolucion_sanitaria)?item.numero_resolucion_sanitaria:'-- o --', 
                                relacion_udes_arranques: (item.relacion_udes_arranques)?item.relacion_udes_arranques:'-- o --',
                                propiedad_terreno: (item.propiedad_terreno)?item.propiedad_terreno:'-- o --'                 
                            }
                        )                        
                    });    
                })
                .catch(error => {
                    console.log('error Ptas')
                })  
            }
        },
        async loadProyect(proy_id){
       
        }
    }  
}
</script>
<style lang="scss">  

    .rep-container {        
        font-family: 'Libre Franklin'!important; 
    }
    .col-style{
        padding:0!important;
        margin:0!important;
    }
    .col-double-iz{
        padding-left: 5px!important;
    }
    .col-double-de{
        padding-right: 5px!important;
    }
    .rep-title{        
        font-size: 19px; /*14px;*/
        font-weight: 600!important;
        line-height: 21.6px;
        letter-spacing: 1px;
        text-align: left;
        color: black;
    }
    .rep-hr{
        color: black;
        margin-top: 23px;  /*15px; */
        margin-bottom: 7px;  /* 5px; */
    }
    .rep-title-section{
        color: black;
        margin-bottom: 13px; /*10px;*/
        font-weight: 900!important;
        line-height: 13.33px;
        font-size: 15px; /*11px */
    }
    .rep-title-table{
        color: black;
        margin-bottom: 8px; /* 5px */
        font-weight: 600!important;
        line-height: 10.91px;
        font-size: 12px; /* 9px; */

    }    
    

    table, th, td {
        font-family: 'Libre Franklin'!important; 
        border: 1px solid #C4C4C4!important;
        border-collapse: collapse;
        text-align: left!important;
        color: black!important;       
        font-weight: 500!important;
        font-size: 10px!important;
        line-height: 9.7px!important;    
    }
    .rep-table-new tr td{
        border: 1px solid #C4C4C4!important;
        width: 25%!important;
        
    }
    .rep-table-new tr th{
        background: #C4C4C4!important; 
        padding-top: 5.5px!important;
        padding-bottom: 5.5px!important;
        padding-left: 5px!important;
        padding-right: 5px!important;

    }
    .rep-table-new tr td, .rep-table-new .rep-table-nodata{
        padding-top: 5.5px!important;
        padding-bottom: 5.5px!important;
        padding-left: 5px!important;
        padding-right: 5px!important;
    }

    .rep-table-new tr .td-style{
        background: #C4C4C4!important; 
        color: black!important; 
        text-align: left!important;   
        font-weight: 500!important;
        font-size: 10px!important;
        line-height: 9.7px!important;    
        height: 10px;
    }
    .table-body tr td{
        border: 1px solid #C4C4C4!important;
        width: 25%!important;
    }
    .table-body tr .td-style{
        background: #C4C4C4!important; 
        color: black!important; 
        text-align: left!important;   
        font-weight: 500!important;
        font-size: 10px!important;
        line-height: 9.7px!important;    
        height: 10px;
    }

    .table-body-da tr td{
        border: 1px solid #C4C4C4!important;
        width: 100%!important;
    }

    .table-body-cap tr td{
        border: 1px solid #C4C4C4!important;
        width: 33.33%!important;
    }
    .table-body-col2 tr td{
        border: 1px solid #C4C4C4!important;
        width: 50%!important;
    }

    .rep-spacer{
        margin-bottom: 13px;
    }    
</style>
