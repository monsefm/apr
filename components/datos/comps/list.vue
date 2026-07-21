<template>   
    <div>
        <v-container fluid>
            <v-row class="content-1">                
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
                <v-col cols=12 class="col-nospace">
                    <template>                                              
                            <v-tabs   
                                class="datos-tabs"                                                    
                                v-model="tab"                            
                                background-color="#D5D5D5"  
                                slider-color="#0B183A" 
                                center-active   
                                centered
                                grow                   
                            > 
                            <v-tab class="tab-1" href="#tab-1" v-if="($store.state.component.tab_actived === null && (user && (user.institucion !== 'DGA' && user.institucion !== 'SUBDERE'))) || ($store.state.component.tab_actived && $store.state.component.tab_actived === 'infra')" >INFRAESTRUCTURA</v-tab>                                   
                            <v-tab class="tab-2" href="#tab-2" v-if="($store.state.component.tab_actived === null && (cedeus_admin|| user && (user.institucion === 'DGA' || user.institucion === 'GORE'))) || ($store.state.component.tab_actived && $store.state.component.tab_actived === 'da')">DERECHOS DE AGUA</v-tab>   
                            <v-tab class="tab-3" href="#tab-3" v-if="($store.state.component.tab_actived === null && (user && user.institucion !== 'SISS')) || ($store.state.component.tab_actived && $store.state.component.tab_actived === 'inv_a')" >INICIATIVAS DE INVERSIÓN</v-tab>                           
                            </v-tabs>                        
                    </template>
                </v-col>              
            </v-row>
            <v-row style="background: #F5F5F5;" data-aos="fade-right" data-aos-duration="1000">              
                <v-col cols=12>
                    <v-container class="context-box2" fluid>                        
                        <v-tabs-items v-model="tab">
                            <!-- TAB INFRAESTRUCTURA -->
                            <v-tab-item key=1 value="tab-1"> 
                                <template>
                                    <div>
                                        <v-row class="new-comp-box">
                                            <v-col cols=12 sm=12 md=3 v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">
                                                <v-card key=1  class="comp-card" color="#D5D5D5" @click="goComponent('FormCaptacion')">                                                   
                                                    <div class="d-flex flex-no-wrap justify-space-between">
                                                        <v-avatar class="comp-card-avatar">
                                                            <v-icon color="#0B183A">mdi-plus-circle</v-icon> 
                                                        </v-avatar>
                                                        <v-card-title class="comp-card-title"><p>AGREGAR INFRAESTRUCTURA DE CAPTACIÓN</p></v-card-title>  
                                                    </div>
                                                </v-card>
                                            </v-col>
                                            <v-col cols=12 sm=12 md=3 v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">
                                                <v-card key=2 class="comp-card" color="#D5D5D5" @click="goComponent('FormAlmacenamiento')">                                                   
                                                    <div class="d-flex flex-no-wrap justify-space-between">
                                                        <v-avatar class="comp-card-avatar">
                                                            <v-icon color="#0B183A">mdi-plus-circle</v-icon> 
                                                        </v-avatar>
                                                        <v-card-title class="comp-card-title"><p>AGREGAR INFRAESTRUCTURA DE ALMACENAMIENTO</p></v-card-title>  
                                                    </div>
                                                </v-card>
                                            </v-col>
                                            <v-col cols=12 sm=12 md=3 v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">
                                                <v-card key=3 class="comp-card" color="#D5D5D5" @click="goComponent('FormRedes')">                                                   
                                                    <div class="d-flex flex-no-wrap justify-space-between">
                                                        <v-avatar class="comp-card-avatar">
                                                            <v-icon color="#0B183A">mdi-plus-circle</v-icon> 
                                                        </v-avatar>
                                                        <v-card-title class="comp-card-title"><p>AGREGAR INFRAESTRUCTURA DE REDES</p></v-card-title>  
                                                    </div>
                                                </v-card>
                                            </v-col>
                                            <v-col cols=12 sm=12 md=3 v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'SEREMI SALUD')">
                                                <v-card key=4 class="comp-card" color="#D5D5D5" @click="goComponent('FormPtas')">                                                   
                                                    <div class="d-flex flex-no-wrap justify-space-between">
                                                        <v-avatar class="comp-card-avatar">
                                                            <v-icon color="#0B183A">mdi-plus-circle</v-icon> 
                                                        </v-avatar>
                                                        <v-card-title class="comp-card-title"><p>AGREGAR INFRAESTRUCTURA DE PTAS</p></v-card-title>  
                                                    </div>
                                                </v-card>
                                            </v-col>                                                                                      
                                        </v-row> 
                                        <v-row class="new-comp-box2" style="text-align: left!important;">
                                            <v-col cols=12 class="col-nospace">
                                                <v-container align=left fluid>
                                                    <span class="new-comp-title">INFRAESTRUCTURAS REGISTRADAS</span>   
                                                    <hr class="new-hr">                                                      
                                                    <v-row>
                                                        <v-col cols=12>
                                                            <p v-if="existeInfraestructura === false" class="comp-message">No existen infraestructuras relacionadas</p>
                                                            <div v-else-if="existeInfraestructura === true" >
                                                                <v-expansion-panels class="comp-list" v-model="activePanel1" accordion>
                                                                     <v-expansion-panel :key="captacion.id"  v-for="captacion in comp_captacion" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">
                                                                        <v-expansion-panel-header class="comp-list-header">
                                                                            <div>CAPTACIÓN | {{captacion.tipo_captacion}}</div>                                                                            
                                                                            <template v-slot:actions>
                                                                                <v-icon color="#0B183A" @click.stop="editItem(captacion.id, 'FormCaptacion')">mdi-pencil</v-icon>
                                                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                                                            </template>
                                                                        </v-expansion-panel-header>
                                                                        <hr class="new-hr">
                                                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                                                            <v-row>   
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Tipo de captación: </strong><span class="view-text">{{captacion.tipo_captacion}}</span></p></v-col>                                            
                                                                                <v-col sm=12 v-if="captacion.tipo_captacion && captacion.tipo_captacion === 'SUBTERRANEA'" class="col-space"><p class="view-label"><strong>Profundidad (metros): </strong><span class="view-text">{{captacion.profundidad_mtrs}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Diámetro (metros): </strong><span class="view-text">{{captacion.diametro_mtrs}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Caudal (litros/segundo): </strong><span class="view-text">{{captacion.caudal_l_s}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Cota (msnm): </strong><span class="view-text">{{captacion.cota_msnm}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Propiedad del terreno: </strong><span class="view-text">{{captacion.propiedad_terreno}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>¿Tiene presurizadora?: </strong><span class="view-text">{{captacion.presurizadora}}</span></p></v-col>                                                                                      
                                                                            </v-row>
                                                                            
                                                                        </v-expansion-panel-content>
                                                                    </v-expansion-panel> 
                                                                    <v-expansion-panel :key="almacenamiento.id"  v-for="almacenamiento in comp_almacenamiento"  v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">
                                                                        <v-expansion-panel-header class="comp-list-header">
                                                                            <div>ALMACENAMIENTO | {{almacenamiento.tipo_estanque}}</div>                                                                            
                                                                            <template v-slot:actions>
                                                                                <v-icon color="#0B183A" @click.stop="editItem(almacenamiento.id, 'FormAlmacenamiento')">mdi-pencil</v-icon>
                                                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                                                            </template>
                                                                        </v-expansion-panel-header>
                                                                        <hr class="new-hr">
                                                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                                                            <v-row>                                            
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Tipo estanque: </strong><span class="view-text">{{almacenamiento.tipo_estanque}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Material estanque: </strong><span class="view-text">{{almacenamiento.material_estanque}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Altura sobre el terreno del estanque (msnm): </strong><span class="view-text">{{almacenamiento.altura_mtrs}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Volumen del estanque (m³): </strong><span class="view-text">{{almacenamiento.volumen_m3}}</span></p></v-col>                                            
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Cota del estanque (msnm): </strong><span class="view-text">{{almacenamiento.cota_estanque_msnm}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Propiedad del terreno: </strong><span class="view-text">{{almacenamiento.propiedad_terreno}}</span></p></v-col> 
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>¿Tiene presurizadora?: </strong><span class="view-text">{{almacenamiento.presurizadora}}</span></p></v-col>
                                                                            </v-row>
                                                                            
                                                                        </v-expansion-panel-content>
                                                                    </v-expansion-panel>
                                                                    <v-expansion-panel :key="redes.id"  v-for="redes in comp_redes" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">
                                                                        <v-expansion-panel-header class="comp-list-header">
                                                                            <div>REDES | {{redes.tipo_red}}</div>                                                                            
                                                                            <template v-slot:actions>
                                                                                <v-icon color="#0B183A" @click.stop="editItem(redes.id, 'FormRedes')">mdi-pencil</v-icon>
                                                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                                                            </template>
                                                                        </v-expansion-panel-header>
                                                                        <hr class="new-hr">
                                                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                                                            <v-row>                                            
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Tipo de distribución: </strong><span class="view-text">{{redes.tipo_red}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Material de la red: </strong><span class="view-text">{{redes.material_red}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Diámetro mínimo de la red (milímetros): </strong><span class="view-text">{{redes.diametro_mm}}</span></p></v-col>                                           
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Longitud de la red (metros): </strong><span class="view-text">{{redes.longitud_mtrs}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Propiedad del terreno: </strong><span class="view-text">{{redes.propiedad_terreno}}</span></p></v-col> 
                                                                            </v-row>
                                                                            
                                                                        </v-expansion-panel-content>
                                                                    </v-expansion-panel>
                                                                    <v-expansion-panel :key="ptas.id"  v-for="ptas in comp_ptas" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'SEREMI SALUD')">
                                                                        <v-expansion-panel-header class="comp-list-header">
                                                                            <div>PTAS | {{ptas.nombre_pta}}</div>                                                                            
                                                                            <template v-slot:actions>
                                                                                <v-icon color="#0B183A" @click.stop="editItem(ptas.id, 'FormPtas')">mdi-pencil</v-icon>
                                                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                                                            </template>
                                                                        </v-expansion-panel-header>
                                                                        <hr class="new-hr">
                                                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                                                            <v-row>
                                                                                <!-- <v-col sm=12 class="col-space"><p class="view-label"><strong>Código PTAS: </strong><span class="view-text">{{ptas.id}}</span></p></v-col>                                     -->
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Nombre de planta de tratamiento: </strong><span class="view-text">{{ptas.nombre_pta}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Administración del sistema: </strong><span class="view-text">{{ptas.propiedad}}</span></p></v-col> 
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>RUT: </strong><span class="view-text">{{ptas.rut}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Año de puesta en marcha: </strong><span class="view-text">{{ptas.año_inicio}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Provincia: </strong><span class="view-text">{{ptas.provincia}}</span></p></v-col> 
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Comuna: </strong><span class="view-text">{{ptas.comuna}}</span></p></v-col> 
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Localidad: </strong><span class="view-text">{{ptas.localidad}}</span></p></v-col> 
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Etapa: </strong><span class="view-text">{{ptas.etapa}}</span></p></v-col>  
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Estado: </strong><span class="view-text">{{ptas.estado}}</span></p></v-col>                                           
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Camino de acceso: </strong><span class="view-text">{{ptas.camino_acceso}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Tecnología del sistema: </strong><span class="view-text">{{ptas.tecnologia_tratamiento}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Número de unidades domiciliarias beneficiarias del proyecto inicial: </strong><span class="view-text">{{ptas.hab_diseño_proyecto}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Número de unidades domiciliarias beneficiarias actuales: </strong><span class="view-text">{{ptas.hab_beneficiados}}</span></p></v-col> 
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>¿Tiene resolución de calificación ambiental?: </strong><span class="view-text">{{ptas.rca}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Número de resolución de calificación ambiental: </strong><span class="view-text">{{ptas.numero_rca}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>¿Tiene resolución sanitaria?: </strong><span class="view-text">{{ptas.resol_sanitaria}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Número de resolución sanitaria: </strong><span class="view-text">{{ptas.numero_resolucion_sanitaria}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>¿Tiene sumario sanitario?: </strong><span class="view-text">{{ptas.sumario_sanitario}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Relación uniones domicialiarias y cantidad de arranques: </strong><span class="view-text">{{ptas.relacion_udes_arranques}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Punto de descarga: </strong><span class="view-text">{{ptas.punto_descarga}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Lugar del efluente: </strong><span class="view-text">{{ptas.lugar_efluente}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Cantidad de volumen de agua descargada (m³/día): </strong><span class="view-text">{{ptas.cantidad_descargada_m3_dia}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Número de plantas elevadoras - PEAS (planta elevadora de aguas servidas): </strong><span class="view-text">{{ptas.numero_peas}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>¿Pagan tarifa los usuarios?: </strong><span class="view-text">{{ptas.usuarios_pagan_tarifa}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Propiedad del terreno: </strong><span class="view-text">{{ptas.propiedad_terreno}}</span></p></v-col> 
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
                                    </div>
                                </template>
                            </v-tab-item>
                            <!-- TAB DERECHOS DE AGUA -->
                            <v-tab-item key=2 value="tab-2">    
                                <template>
                                    <div>
                                        <v-row class="new-comp-box">
                                            <v-col cols=12 sm=12 md=3 v-if="cedeus_admin|| user && (user.institucion === 'DGA' || user.institucion === 'GORE')">
                                                <v-card key=1  class="comp-card" color="#D5D5D5" @click="goComponent('FormDA','sub')">                                                   
                                                    <div class="d-flex flex-no-wrap justify-space-between">
                                                        <v-avatar class="comp-card-avatar">
                                                            <v-icon color="#0B183A">mdi-plus-circle</v-icon> 
                                                        </v-avatar>
                                                        <v-card-title class="comp-card-title"><p class="comp-card-title-da">AGREGAR DERECHO DE AGUA SUBTERRÁNEO</p></v-card-title>  
                                                    </div>
                                                </v-card>
                                            </v-col>
                                            <v-col cols=12 sm=12 md=3 v-if="cedeus_admin|| user && (user.institucion === 'DGA' || user.institucion === 'GORE')">
                                                <v-card key=2 class="comp-card" color="#D5D5D5" @click="goComponent('FormDA','sup')">                                                   
                                                    <div class="d-flex flex-no-wrap justify-space-between">
                                                        <v-avatar class="comp-card-avatar">
                                                            <v-icon color="#0B183A">mdi-plus-circle</v-icon> 
                                                        </v-avatar>
                                                        <v-card-title class="comp-card-title"><p class="comp-card-title-da">AGREGAR DERECHO DE AGUA SUPERFICIAL</p></v-card-title>  
                                                    </div>
                                                </v-card>
                                            </v-col>                                                                                                                                 
                                        </v-row> 
                                        <v-row class="new-comp-box2" style="text-align: left!important;">
                                            <v-col cols=12 class="col-nospace">
                                                <v-container align=left fluid>
                                                    <span class="new-comp-title">DERECHOS DE AGUA REGISTRADOS</span>   
                                                    <hr class="new-hr">                                                      
                                                    <v-row>
                                                        <v-col cols=12>
                                                            <p v-if="existeDA === false" class="comp-message">No existen derechos de agua relacionados</p>
                                                            <div v-else-if="existeDA === true" >
                                                                <v-expansion-panels class="comp-list" v-model="activePanel1" accordion>
                                                                     <v-expansion-panel :key="derechos_agua.id"  v-for="derechos_agua in comp_derechoagua" v-if="cedeus_admin || user && (user.institucion === 'DGA' || user.institucion === 'GORE')">
                                                                        <v-expansion-panel-header class="comp-list-header">
                                                                            <div>{{(derechos_agua.tipo_derecho_agua === 'SUBTERRANEA')?'SUBTERRÁNEO':'SUPERFICIAL'}} | EXPEDIENTE {{derechos_agua.codigo_expediente}}</div>                                                                            
                                                                            <template v-slot:actions>
                                                                                <v-icon color="#0B183A" @click.stop="editItem(derechos_agua.id, 'FormDA')">mdi-pencil</v-icon>
                                                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                                                            </template>
                                                                        </v-expansion-panel-header>
                                                                        <hr class="new-hr">
                                                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                                                            <v-row>   
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Código de expediente: </strong><span class="view-text">{{derechos_agua.codigo_expediente}}</span></p></v-col>                                            
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Provincia: </strong><span class="view-text">{{derechos_agua.provincia}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Comuna: </strong><span class="view-text">{{derechos_agua.comuna}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Localidad: </strong><span class="view-text">{{derechos_agua.localidad}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Nombre oficial SSR: </strong><span class="view-text">{{derechos_agua.nombre_ssr}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Tipo de asignación a SSR: </strong><span class="view-text">{{derechos_agua.tipo_asignacion_ssr}}</span></p></v-col> 
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Número de solicitudes: </strong><span class="view-text">{{derechos_agua.numero_solicitud}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Nombre del solicitante: </strong><span class="view-text">{{derechos_agua.nombre_solicitante}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Unidad administrativa generadora de resolución, oficio, CBR: </strong><span class="view-text">{{derechos_agua.unidad_resolucion_oficio_cbr}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Fecha de resolución: </strong><span class="view-text">{{derechos_agua.fecha_resolucion}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Número de resolución: </strong><span class="view-text">{{derechos_agua.numero_resolucion}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Toma de razón: </strong><span class="view-text">{{derechos_agua.toma_razon}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Tipo del uso del derecho de agua: </strong><span class="view-text">{{derechos_agua.tipo_uso_derecho_agua}}</span></p></v-col>  
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Tipo de derecho del agua: </strong><span class="view-text">{{derechos_agua.tipo_derecho_agua}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Tipo de fuente: </strong><span class="view-text">{{derechos_agua.tipo_fuente}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Fuente de origen del derecho de agua: </strong><span class="view-text">{{derechos_agua.fuente_derecho_agua}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'" ><p class="view-label"><strong>Cuenca hidrológica: </strong><span class="view-text">{{derechos_agua.cuenca}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'" ><p class="view-label"><strong>Subcuenca hidrológica: </strong><span class="view-text">{{derechos_agua.subcuenca}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'" ><p class="view-label"><strong>Sub-subcuenca hidrológica: </strong><span class="view-text">{{derechos_agua.sub_subcuenca}}</span></p></v-col>                                              
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Ejercicio del derecho: </strong><span class="view-text">{{derechos_agua.ejercicio_derecho}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Definición del derecho de agua: </strong><span class="view-text">{{derechos_agua.definicion_derecho_agua}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Caudal anual promedio (litros/segundo): </strong><span class="view-text">{{derechos_agua.caudal_anual_promedio_ltrs_seg}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'" ><p class="view-label"><strong>Caudal ecológico promedio: </strong><span class="view-text">{{derechos_agua.caudal_ecologico_promedio_ltrs_seg}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'" ><p class="view-label"><strong>Nombre del acuífero o sector hidrogeológico al que pertenece: </strong><span class="view-text">{{derechos_agua.nombre_acuifero_sector_hidrogeologico}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'"><p class="view-label"><strong>Nombre del sector hidrogeológico de aprovechamiento común (CHAC): </strong><span class="view-text">{{derechos_agua.nombre_shac}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'" ><p class="view-label"><strong>Volumen (m³): </strong><span class="view-text">{{derechos_agua.volumen_m3}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'" ><p class="view-label"><strong>Radio (metros): </strong><span class="view-text">{{derechos_agua.radio_mtrs}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'" ><p class="view-label"><strong>Profundidad (metros): </strong><span class="view-text">{{derechos_agua.profundidad_mtrs}}</span></p></v-col>  
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Detalles de convenio de gestión: </strong><span class="view-text">{{derechos_agua.detalles_convenio_gestion}}</span></p></v-col>  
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
                                    </div>
                                </template>    
                            </v-tab-item>
                            <!-- TAB INICIATIVAS DE INVERSIÓN -->
                            <v-tab-item key=3 value="tab-3">    
                                <template>
                                    <div>
                                        <v-row class="new-comp-box">
                                            <v-col cols=12 sm=12 md=3 v-if="cedeus_admin || user && (user.institucion !== 'SISS')">
                                                <v-card key=1  class="comp-card" color="#D5D5D5" @click="goComponent('FormInv', 'a')">                                                   
                                                    <div class="d-flex flex-no-wrap justify-space-between">
                                                        <v-avatar class="comp-card-avatar">
                                                            <v-icon color="#0B183A">mdi-plus-circle</v-icon> 
                                                        </v-avatar>
                                                        <v-card-title class="comp-card-title"><p class="comp-card-title-da">AGREGAR INICIATIVA DE INVERSIÓN</p></v-card-title>  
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
                                                                            <div>{{iniciativas_inversion.codigo_bip ? iniciativas_inversion.codigo_bip : 'SIN CÓDIGO BIP'}} | {{iniciativas_inversion.nombre_sistema_activo}}</div>                                                                            
                                                                            <template v-slot:actions>
                                                                                <v-icon color="#0B183A" @click.stop="editItem(iniciativas_inversion.id, 'FormInv')">mdi-pencil</v-icon>
                                                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                                                            </template>
                                                                        </v-expansion-panel-header>
                                                                        <hr class="new-hr">
                                                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                                                            <v-row>  
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Código activo: </strong><span class="view-text">{{iniciativas_inversion.codigo_id_ssr_activa}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Nombre sistema activo: </strong><span class="view-text">{{iniciativas_inversion.nombre_sistema_activo}}</span></p></v-col>
                                                                                <v-col sm=12 class="col-space"><p class="view-label"><strong>Estado activo: </strong><span class="view-text">{{iniciativas_inversion.estado_inversion_activo}}</span></p></v-col>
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
                                    </div>
                                </template>    
                            </v-tab-item>
                        </v-tabs-items>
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
            // title_component: (this.$store.state.component.ssr_code === null || this.$store.state.component.ssr_code === '')?"Nuevo registro":"Editar registro", 
            tab: 'tab-1',
            activePanel1: null,
            activePanel2: null,           
            cedeus_admin: false,                                
            breadcrumbs_items: [
                { text: 'Registros activos', component: 'ListadoDatos', disabled: false },
                { text: 'SSR', component: 'OptVer', disabled: false },  
                { text: 'Nuevo componente', component: 'ListadoComps', disabled: true },             
            ],
            existeInfraestructura: '',           
            comp_captacion: [],
            comp_almacenamiento: [],    
            comp_redes: [],
            comp_ptas: [],
            existeDA: '',     
            comp_derechoagua: [],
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


        console.log('currentSSR: '+this.currentSSR);       
        // console.log('this.$store.state.component.ssr_option: '+this.$store.state.component.ssr_option);
        // console.log('this.$store.state.component.tab_actived: '+this.$store.state.component.tab_actived);
        
        if(this.currentSSR){
            this.breadcrumbs_items[1].text = this.currentSSR;           

            await this.statusTable(this.currentSSR);

            this.existeInfraestructura = (this.$store.state.component.status_data && (parseInt(this.$store.state.component.status_data.cap)+parseInt(this.$store.state.component.status_data.alm)+parseInt(this.$store.state.component.status_data.red)+parseInt(this.$store.state.component.status_data.pta)) > 0)?true:false;
            this.existeDA = (this.$store.state.component.status_data && (parseInt(this.$store.state.component.status_data.da) > 0))?true:false;
            this.existeInversion = (this.$store.state.component.status_data && (parseInt(this.$store.state.component.status_data.inv_a) > 0))?true:false;
            this.loadData();
        }
        console.log(this.existeInfraestructura) 
        console.log(this.existeDA)
        console.log(this.existeInversion)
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
            
            if(opt === 'sub' || opt === 'sup'){
                this.$store.commit("component/putTipoDA", opt); 
            }
            if(opt === 'a' || opt === 'p'){
                this.$store.commit("component/putTipoInv", opt); 
            }
            if(val === 'OptVer'){
                this.$store.commit("component/putSSRoption", 'i'); 
            }

            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
           
        },        
        editItem(id, component){
            this.$store.commit("component/putSSRcode", null);            
            this.$store.commit("component/putID", null); 
            
            this.$store.commit("component/putSSRcode", this.currentSSR);            
            this.$store.commit("component/putID", id); 

            this.$store.commit("component/changeComponent", component); 
            this.$emit('current-component',component) 
            
        },
        async loadData(){ 
            
            if(this.cedeus_admin || (this.user && (this.user.institucion === 'GORE' || this.user.institucion === 'DGA'))){                             
                if(this.$store.state.component.status_data.da > 0)  {   this.loadDA();   }
            }  

            if(this.cedeus_admin || (this.user && (this.user.institucion === 'GORE' || this.user.institucion === 'SUBSSR'))){
                if(this.$store.state.component.status_data.cap > 0) {   this.loadCap();   }
                if(this.$store.state.component.status_data.alm > 0) {   this.loadAlm();   }
                if(this.$store.state.component.status_data.red > 0) {   this.loadRed();   }               
            } 

            if(this.cedeus_admin || (this.user && (this.user.institucion === 'SEREMI SALUD' || this.user.institucion === 'SUBSSR'))){                            
               if(this.$store.state.component.status_data.pta > 0) {   this.loadPtas();   }
            }

            if(this.cedeus_admin || (this.user && this.user.institucion !== 'SISS')){
                if(this.$store.state.component.status_data.inv_a > 0) {   this.loadInv();   }
            }

            
        },        
        //DERECHOS DE AGUA METHODS
        async loadDA(){
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {                    
                    await this.$axios.get("deragua/?ssr=" + this.currentSSR + '&order_tipo=2', header)
                    .then((response) => { 
                            response.data.forEach(item => {                            
                                this.comp_derechoagua.push(
                                    {
                                        id: item.id,
                                        codigo_expediente: item.codigo_expediente, 
                                        numero_solicitud: item.numero_solicitud,
                                        provincia: item.provincia, 
                                        comuna: item.comuna, 
                                        localidad: item.localidad, 
                                        nombre_ssr: item.nombre_ssr, 
                                        nombre_solicitante: item.nombre_solicitante,
                                        unidad_resolucion_oficio_cbr: item.unidad_resolucion_oficio_cbr,
                                        fecha_resolucion: item.fecha_resolucion,
                                        numero_resolucion: item.numero_resolucion,
                                        toma_razon: item.toma_razon,
                                        tipo_uso_derecho_agua: item.tipo_uso_derecho_agua,
                                        tipo_derecho_agua: item.tipo_derecho_agua,
                                        tipo_fuente: item.tipo_fuente,
                                        cuenca: item.cuenca, 
                                        subcuenca: item.subcuenca, 
                                        sub_subcuenca: item.sub_subcuenca,                           
                                        fuente_derecho_agua: item.fuente_derecho_agua, 
                                        ejercicio_derecho: item.ejercicio_derecho, 
                                        caudal_anual_promedio_ltrs_seg: item.caudal_anual_promedio_ltrs_seg,
                                        caudal_ecologico_promedio_ltrs_seg: item.caudal_ecologico_promedio_ltrs_seg, 
                                        volumen_m3: item.volumen_m3,
                                        radio_mtrs: item.radio_mtrs, 
                                        profundidad_mtrs: item.profundidad_mtrs,
                                        nombre_acuifero_sector_hidrogeologico: item.nombre_acuifero_sector_hidrogeologico, 
                                        nombre_shac: item.nombre_shac, 
                                        definicion_derecho_agua: item.definicion_derecho_agua,
                                        tipo_asignacion_ssr: item.tipo_asignacion_ssr,
                                        detalles_convenio_gestion: item.detalles_convenio_gestion                     
                                    }
                                )
                            });           
                           
                            
                    })
                    .catch(error => {
                        console.log('error Derechos de Agua')
                    })      
                }
        },        

        //CAPTACION METHODS
        async loadCap(){ 
            this.comp_captacion = [];          
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                   
                    await this.$axios.get("captacion/?ssr=" + this.currentSSR, header)
                    .then((response) => {  
                            response.data.forEach(item => {                            
                                this.comp_captacion.push(
                                    {
                                        id: item.id,
                                        tipo_captacion: item.tipo_captacion,
                                        profundidad_mtrs: item.profundidad_mtrs,
                                        diametro_mtrs: item.diametro_mtrs,
                                        caudal_l_s: item.caudal_l_s,
                                        cota_msnm: item.cota_msnm,
                                        infraestructura_captacion: item.infraestructura_captacion,
                                        presurizadora: item.presurizadora,
                                        propiedad_terreno: item.propiedad_terreno                               
                                    }
                                )
                            });
                    })
                    .catch(error => {
                        console.log('error Captación')
                    })      
                }
        },        

        //ALMACENAMIENTO METHODS
        async loadAlm(){
            this.comp_almacenamiento = [];            
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {                  
                await this.$axios.get("almacenamiento/?ssr=" + this.currentSSR, header)
                .then((response) => {  
                    response.data.forEach(item => {                            
                        this.comp_almacenamiento.push(
                            {
                                id: item.id,                                                          
                                tipo_estanque: item.tipo_estanque,
                                material_estanque: item.material_estanque, 
                                altura_mtrs: item.altura_mtrs, 
                                volumen_m3: item.volumen_m3,                            
                                cota_estanque_msnm: item.cota_estanque_msnm, 
                                presurizadora: item.presurizadora, 
                                infraestructura_almacenamiento: item.infraestructura_almacenamiento,
                                propiedad_terreno: item.propiedad_terreno                          
                            }
                        )
                    });                            
                                                                    
                                                            
                })
                .catch(error => {
                    console.log('error Almacenamiento')
                })      
            }
        },        

        //REDES METHODS
        async loadRed(){     
            this.comp_redes = [];          
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {                    
                    await this.$axios.get("redes/?ssr=" + this.currentSSR, header)
                    .then((response) => { 
                         response.data.forEach(item => {                            
                            this.comp_redes.push(
                                {                                    
                                    id: item.id,
                                    tipo_red: item.tipo_red,
                                    material_red:item.material_red, 
                                    diametro_mm:item.diametro_mm,                        
                                    longitud_mtrs:item.longitud_mtrs,
                                    propiedad_terreno: item.propiedad_terreno                        
                                }
                            )
                        });           
                    })
                    .catch(error => {
                        console.log('error Redes')
                    })      
                }
        },        

        //PTAS METHODS   
        async loadPtas(){  
            this.comp_ptas = [];          
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {                    
                    await this.$axios.get("ptas/?ssr=" + this.currentSSR, header)       
                    .then((response) => { 
                            response.data.forEach(item => {                            
                                this.comp_ptas.push(
                                    {                                    
                                        id: item.id,                                          
                                        nombre_pta: item.nombre_pta,                            
                                        provincia: item.provincia, 
                                        comuna: item.comuna, 
                                        localidad: item.localidad, 
                                        propiedad: item.propiedad,                             
                                        rut: item.rut, 
                                        año_inicio: item.año_inicio, 
                                        estado: item.estado, 
                                        etapa: item.etapa,                           
                                        tecnologia_tratamiento: item.tecnologia_tratamiento, 
                                        camino_acceso: item.camino_acceso, 
                                        rca: item.rca, 
                                        hab_diseño_proyecto: item.hab_diseño_proyecto,
                                        hab_beneficiados: item.hab_beneficiados, 
                                        resol_sanitaria: item.resol_sanitaria, 
                                        sumario_sanitario: item.sumario_sanitario,                           
                                        lugar_efluente: item.lugar_efluente, 
                                        cantidad_descargada_m3_dia: item.cantidad_descargada_m3_dia, 
                                        usuarios_pagan_tarifa: item.usuarios_pagan_tarifa,  
                                        punto_descarga: item.punto_descarga,  
                                        numero_peas: item.numero_peas,  
                                        numero_rca: item.numero_rca, 
                                        numero_resolucion_sanitaria: item.numero_resolucion_sanitaria, 
                                        relacion_udes_arranques: item.relacion_udes_arranques,
                                        propiedad_terreno: item.propiedad_terreno                    
                                    }
                                )
                            });    
                    })
                    .catch(error => {
                        console.log('error Ptas')
                    })      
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
                    await this.$axios.get("inversion/?ssr=" + this.currentSSR + '&opt=a', header)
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