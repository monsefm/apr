<template>   
    <div>
        <v-container fluid>
            <v-row class="content-1" style="padding-bottom:1.2rem;">                
                <v-col cols=12 md=6>
                    <v-container align="left" class="context-box1-new" fluid>
                        <div class="context-box1-icon">
                             <LogoIcon /> 
                        </div>
                        <div class="context-box1-info" style="margin-top:0.5rem;">    
                            <h2 class="content-title">{{title_view}}</h2> 
                            <p style="margin-bottom: 0.2rem;" class="subtitle-2 user-subtitle">CÓDIGO SSR: <span class="user-subtitle-detail">{{currentSSR}}</span></p> 
                            <p class="subtitle-2 user-subtitle hidden-dato">USUARIO: <span class="user-subtitle-detail">{{accountUser.username}} [{{accountUser.profile}}]</span></p>
                        </div>      
                    </v-container>
                </v-col>  
                <v-col cols=12 md=6>
                    <v-container align="right" class="context-box1" fluid>  
                        <div class="breadcrumbs-div">   
                            <v-breadcrumbs :items="breadcrumbs_items" class="breadcrumbs" style="background-color: transparent!important;">
                                <template v-slot:item="{ item }">
                                <v-breadcrumbs-item
                                    @click="volver"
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
            <v-row data-aos="fade-right" data-aos-duration="1000" style="background-color: #f5f5f5;">
                <v-col cols=12>
                    <v-container align="center" class="context-box2" fluid>                      
                        <div id="map"></div>
                        <div class="box-info-view" v-if="$store.state.component.ssr_option === 'i'">
                           <h3 class="view-title">Caracterización SSR</h3>
                           <v-expansion-panels v-model="activePanel1" accordion>
                                <v-expansion-panel>
                                    <v-expansion-panel-header class="comp-list-header">
                                        <div>IDENTIFICACIÓN</div>
                                        <template v-slot:actions>
                                            <v-icon  v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE' || user.institucion === 'SUBDERE' /*|| user.institucion === 'SEREMI SALUD'*/)" color="#0B183A" @click.stop="editItem(currentSSR,currentSSR, 'Dato', 1)">mdi-pencil</v-icon>
                                            <v-icon color="#0B183A">$expand</v-icon>
                                        </template>
                                    </v-expansion-panel-header>
                                    <hr class="new-hr">
                                    <v-expansion-panel-content class="mt-2">  
                                        <v-row>                                           
                                            <v-col sm=12 class="col-space"><p class="view-label">Código SIAPR: <span class="view-text">{{identificacion.codigo_siapr}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Nombre oficial del sistema: <span class="view-text">{{identificacion.nombre_sistema}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Tipo de solución: <span class="view-text">{{identificacion.tipo_ssr}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">RUT: <span class="view-text">{{identificacion.rut}}</span></p></v-col>                                            
                                            <v-col sm=12 class="col-space"><p class="view-label">Año de puesta en marcha: <span class="view-text">{{identificacion.año_inicio}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Número de resolución sanitaria (de funcionamiento): <span class="view-text">{{identificacion.numero_resolucion_sanitaria_funcionamiento}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Número de resolución de proyecto: <span class="view-text">{{identificacion.numero_resolucion_proyecto}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Número de resolución de renovación: <span class="view-text">{{identificacion.numero_resolucion_renovacion}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">¿Resolución de funcionamiento al día?: <span class="view-text">{{identificacion.resolucion}}</span></p></v-col>                                            
                                            <!-- <v-col sm=12 class="col-space"><p class="view-label">Estado de inversión SSR: <span class="view-text">{{identificacion.estado}}</span></p></v-col> -->
                                            <v-col sm=12 class="col-space"><p class="view-label">Clasificación de los operadores de SSR: <span class="view-text">{{identificacion.clasificacion_ssr}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Clasificación de la tipología de localidad: <span class="view-text">{{identificacion.tipologia_asentamiento}}</span></p></v-col>                                           
                                        </v-row>
                                    </v-expansion-panel-content>
                                </v-expansion-panel>
                                <v-expansion-panel>
                                    <v-expansion-panel-header class="comp-list-header">
                                        <div>LOCALIZACIÓN</div>
                                        <template v-slot:actions>                             
                                            <v-icon color="#0B183A">$expand</v-icon>
                                        </template>
                                    </v-expansion-panel-header>
                                    <hr class="new-hr">
                                    <v-expansion-panel-content class="mt-2">  
                                        <v-row>
                                            <v-col sm=12 class="col-space"><p class="view-label">Región: <span class="view-text">[{{localizacion.codigo_region}}] {{localizacion.region}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Provincia: <span class="view-text">[{{localizacion.codigo_provincia}}] {{localizacion.provincia}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Comuna: <span class="view-text">[{{localizacion.codigo_comuna}}] {{localizacion.comuna}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Localidad: <span class="view-text">[{{localizacion.codigo_localidad}}] {{localizacion.localidad}}</span></p></v-col>                                            
                                            <v-col sm=12 class="col-space"><p class="view-label">Entidad rural: <span class="view-text">[{{localizacion.codigo_entidad_rural}}] {{localizacion.entidad_rural}}</span></p></v-col>
                                        </v-row>
                                    </v-expansion-panel-content>
                                </v-expansion-panel>
                                <v-expansion-panel>
                                    <v-expansion-panel-header class="comp-list-header">
                                        <div>ADMINISTRACIÓN</div>
                                        <template v-slot:actions>
                                             <v-icon  v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')" color="#0B183A" @click.stop="editItem(currentSSR,currentSSR, 'Dato',2)">mdi-pencil</v-icon>
                                            <v-icon color="#0B183A">$expand</v-icon>
                                        </template>
                                    </v-expansion-panel-header>
                                    <hr class="new-hr">
                                    <v-expansion-panel-content class="mt-2">  
                                        <v-row>
                                            <v-col sm=12 class="col-space"><p class="view-label">Situación de la administración: <span class="view-text">{{administracion.situacion_administracion}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Tipo de operador SSR: <span class="view-text">{{administracion.tipo_operador}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Entidad/es financiadora/s: <span class="view-text">{{administracion.entidades_financiadoras}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Tipo de fondo financiamiento SSR: <span class="view-text">{{administracion.tipo_fondo_financiamiento}}</span></p></v-col>                                            
                                            <v-col sm=12 class="col-space"><br><p class="view-label">CONTACTO</p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Nombre contacto: <span class="view-text">{{administracion.nombre_contacto}}</span></p></v-col>                                      
                                            <v-col sm=12 class="col-space"><p class="view-label">Mail de contacto: <span class="view-text">{{administracion.mail}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Cargo contacto: <span class="view-text">{{administracion.cargo_contacto}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Teléfono de contacto: <span class="view-text">{{administracion.telefono_contacto}}</span></p></v-col>
                                        </v-row>
                                    </v-expansion-panel-content>
                                </v-expansion-panel>
                                <v-expansion-panel>
                                    <v-expansion-panel-header class="comp-list-header">
                                        <div>POBLACIÓN ATENDIDA</div>
                                        <template v-slot:actions>
                                             <v-icon  v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')" color="#0B183A" @click.stop="editItem(currentSSR,currentSSR, 'Dato',3)">mdi-pencil</v-icon>
                                            <v-icon color="#0B183A">$expand</v-icon>
                                        </template>
                                    </v-expansion-panel-header>
                                    <hr class="new-hr">
                                    <v-expansion-panel-content class="mt-2">  
                                        <v-row>
                                            <v-col sm=12 class="col-space"><p class="view-label">Número de arranques al período de evaluación: <span class="view-text">{{poblacion_atendida.numero_arranques}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Número de habitantes abastecidos: <span class="view-text">{{poblacion_atendida.numero_habitantes_abastecidos}} {{info_pa}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Cantidad de centros de educación beneficiarios del SSR: <span class="view-text">{{poblacion_atendida.cantidad_centros_educacion_beneficiarios}}</span></p></v-col>                                           
                                            <v-col sm=12 class="col-space"><p class="view-label">Cantidad de centros de salud beneficiarios del SSR: <span class="view-text">{{poblacion_atendida.cantidad_centros_salud_beneficiarios}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Cantidad de equipamientos de bomberos beneficiarios del SSR: <span class="view-text">{{poblacion_atendida.cantidad_equipamientos_bomberos_beneficiarios}}</span></p></v-col>  
                                            <v-col sm=12 class="col-space"><p class="view-label">Cantidad de equipamientos de carabineros beneficiarios del SSR: <span class="view-text">{{poblacion_atendida.cantidad_equipamientos_bomberos_beneficiarios}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Cantidad de equipamientos comunitarios beneficiarios del SSR: <span class="view-text">{{poblacion_atendida.cantidad_equipamientos_comunitarios_beneficiarios}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Número total de equipamientos: <span class="view-text">{{poblacion_atendida.numero_equipamientos_totales}}</span></p></v-col>  
                                        </v-row>
                                    </v-expansion-panel-content>
                                </v-expansion-panel>
                           </v-expansion-panels>
                           <br><br><br>
                           <h3 class="view-title">Infraestructura SSR</h3>
                            <p v-if="existeInfraestructura === false" class="comp-message">No existen infraestructuras relacionadas</p>
                            <div v-else-if="existeInfraestructura === true" >
                                    <v-expansion-panels class="comp-list" v-model="activePanel2" accordion>
                                        <v-expansion-panel :key="captacion.id"  v-for="captacion in comp_captacion">
                                        <v-expansion-panel-header class="comp-list-header">
                                            <div>Captación | {{captacion.tipo_captacion}}</div>                                                                            
                                            <template v-slot:actions>
                                                <v-icon v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')" color="#0B183A" @click.stop="editItem(captacion.id, currentSSR, 'FormCaptacion', 'infra-edit')">mdi-pencil</v-icon> 
                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                            </template>             
                                        </v-expansion-panel-header>
                                        <hr class="new-hr">
                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                            <v-row>   
                                                <v-col sm=12 class="col-space"><p class="view-label">Tipo de captación: <span class="view-text">{{captacion.tipo_captacion}}</span></p></v-col>                                            
                                                <v-col sm=12 v-if="captacion.tipo_captacion && captacion.tipo_captacion === 'SUBTERRANEA'" class="col-space"><p class="view-label">Profundidad (metros): <span class="view-text">{{captacion.profundidad_mtrs}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Diámetro (metros): <span class="view-text">{{captacion.diametro_mtrs}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Caudal (litros/segundo): <span class="view-text">{{captacion.caudal_l_s}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Cota (msnm): <span class="view-text">{{captacion.cota_msnm}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Propiedad del terreno: <span class="view-text">{{captacion.propiedad_terreno}}</span></p></v-col> 
                                                <v-col sm=12 class="col-space"><p class="view-label">¿Tiene presurizadora?: <span class="view-text">{{captacion.presurizadora}}</span></p></v-col>                                                                                      
                                            </v-row>
                                            
                                        </v-expansion-panel-content>
                                    </v-expansion-panel> 
                                    <v-expansion-panel :key="almacenamiento.id"  v-for="almacenamiento in comp_almacenamiento">
                                        <v-expansion-panel-header class="comp-list-header">
                                            <div>Almacenamiento | {{almacenamiento.tipo_estanque}}</div>                                                                            
                                            <template v-slot:actions>
                                                <v-icon v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')" color="#0B183A" @click.stop="editItem(almacenamiento.id, currentSSR, 'FormAlmacenamiento', 'infra-edit')">mdi-pencil</v-icon>
                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                            </template>
                                        </v-expansion-panel-header>
                                        <hr class="new-hr">
                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                            <v-row>                                            
                                                <v-col sm=12 class="col-space"><p class="view-label">Tipo estanque: <span class="view-text">{{almacenamiento.tipo_estanque}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Material estanque: <span class="view-text">{{almacenamiento.material_estanque}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Altura sobre el terreno del estanque (msnm): <span class="view-text">{{almacenamiento.altura_mtrs}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Volumen del estanque (m³): <span class="view-text">{{almacenamiento.volumen_m3}}</span></p></v-col>                                            
                                                <v-col sm=12 class="col-space"><p class="view-label">Cota del estanque (msnm): <span class="view-text">{{almacenamiento.cota_estanque_msnm}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Propiedad del terreno: <span class="view-text">{{almacenamiento.propiedad_terreno}}</span></p></v-col> 
                                                <v-col sm=12 class="col-space"><p class="view-label">¿Tiene presurizadora?: <span class="view-text">{{almacenamiento.presurizadora}}</span></p></v-col>
                                            </v-row>
                                            
                                        </v-expansion-panel-content>
                                    </v-expansion-panel>
                                    <v-expansion-panel :key="redes.id"  v-for="redes in comp_redes">
                                        <v-expansion-panel-header class="comp-list-header">
                                            <div>Redes | {{redes.tipo_red}}</div>                                                                            
                                            <template v-slot:actions>
                                                <v-icon v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')" color="#0B183A" @click.stop="editItem(redes.id,currentSSR, 'FormRedes', 'infra-edit')">mdi-pencil</v-icon>
                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                            </template>
                                        </v-expansion-panel-header>
                                        <hr class="new-hr">
                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                            <v-row>                                            
                                                <v-col sm=12 class="col-space"><p class="view-label">Tipo de distribución: <span class="view-text">{{redes.tipo_red}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Material de la red: <span class="view-text">{{redes.material_red}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Diámetro mínimo de la red (milímetros): <span class="view-text">{{redes.diametro_mm}}</span></p></v-col>                                           
                                                <v-col sm=12 class="col-space"><p class="view-label">Longitud de la red (metros): <span class="view-text">{{redes.longitud_mtrs}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Propiedad del terreno: <span class="view-text">{{redes.propiedad_terreno}}</span></p></v-col> 
                                            </v-row>
                                            
                                        </v-expansion-panel-content>
                                    </v-expansion-panel>
                                    <v-expansion-panel :key="ptas.id"  v-for="ptas in comp_ptas" >
                                        <v-expansion-panel-header class="comp-list-header">
                                            <div>PTAS | {{ptas.nombre_pta}}</div>                                                                            
                                            <template v-slot:actions>
                                                <v-icon v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' /*|| user.institucion === 'SEREMI SALUD'*/)" color="#0B183A" @click.stop="editItem(ptas.id,currentSSR, 'FormPtas', 'infra-edit')">mdi-pencil</v-icon>
                                                <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                            </template>
                                        </v-expansion-panel-header>
                                        <hr class="new-hr">
                                        <v-expansion-panel-content class="mt-2 comp-list-content">  
                                            <v-row>
                                                <!-- <v-col sm=12 class="col-space"><p class="view-label">Código PTAS: <span class="view-text">{{ptas.id}}</span></p></v-col>                                     -->
                                                <v-col sm=12 class="col-space"><p class="view-label">Nombre de planta de tratamiento: <span class="view-text">{{ptas.nombre_pta}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Administración del sistema: <span class="view-text">{{ptas.propiedad}}</span></p></v-col> 
                                                <v-col sm=12 class="col-space"><p class="view-label">RUT: <span class="view-text">{{ptas.rut}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Año de puesta en marcha: <span class="view-text">{{ptas.año_inicio}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Provincia: <span class="view-text">{{ptas.provincia}}</span></p></v-col> 
                                                <v-col sm=12 class="col-space"><p class="view-label">Comuna: <span class="view-text">{{ptas.comuna}}</span></p></v-col> 
                                                <v-col sm=12 class="col-space"><p class="view-label">Localidad: <span class="view-text">{{ptas.localidad}}</span></p></v-col> 
                                                <v-col sm=12 class="col-space"><p class="view-label">Etapa: <span class="view-text">{{ptas.etapa}}</span></p></v-col>  
                                                <v-col sm=12 class="col-space"><p class="view-label">Estado: <span class="view-text">{{ptas.estado}}</span></p></v-col>                                           
                                                <v-col sm=12 class="col-space"><p class="view-label">Camino de acceso: <span class="view-text">{{ptas.camino_acceso}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Tecnología del sistema: <span class="view-text">{{ptas.tecnologia_tratamiento}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Número de unidades domiciliarias beneficiarias del proyecto inicial: <span class="view-text">{{ptas.hab_diseño_proyecto}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Número de unidades domiciliarias beneficiarias actuales: <span class="view-text">{{ptas.hab_beneficiados}}</span></p></v-col> 
                                                <v-col sm=12 class="col-space"><p class="view-label">¿Tiene resolución de calificación ambiental?: <span class="view-text">{{ptas.rca}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Número de resolución de calificación ambiental: <span class="view-text">{{ptas.numero_rca}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">¿Tiene resolución sanitaria?: <span class="view-text">{{ptas.resol_sanitaria}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Número de resolución sanitaria: <span class="view-text">{{ptas.numero_resolucion_sanitaria}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">¿Tiene sumario sanitario?: <span class="view-text">{{ptas.sumario_sanitario}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Relación uniones domicialiarias y cantidad de arranques: <span class="view-text">{{ptas.relacion_udes_arranques}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Punto de descarga: <span class="view-text">{{ptas.punto_descarga}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Lugar del efluente: <span class="view-text">{{ptas.lugar_efluente}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Cantidad de volumen de agua descargada (m³/día): <span class="view-text">{{ptas.cantidad_descargada_m3_dia}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Número de plantas elevadoras - PEAS (planta elevadora de aguas servidas): <span class="view-text">{{ptas.numero_peas}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">¿Pagan tarifa los usuarios?: <span class="view-text">{{ptas.usuarios_pagan_tarifa}}</span></p></v-col>
                                                <v-col sm=12 class="col-space"><p class="view-label">Propiedad del terreno: <span class="view-text">{{ptas.propiedad_terreno}}</span></p></v-col> 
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
                            <div class="div-info-add" v-if="user && (user.institucion !== 'DGA' && user.institucion !== 'SUBDERE' && user.institucion !== 'SISS' && user.institucion !== 'SEREMI SALUD')"><v-btn class="add-component-btn" color="primary" @click.prevent="addComponents(currentSSR, null, 'infra')" >AGREGAR INFRAESTRUCTURA</v-btn> </div>
                           <br><br><br>
                           <h3 class="view-title">Derechos de agua</h3>
                            <p v-if="existeDA === false" class="comp-message">No existen derechos de agua relacionados</p>
                                <div v-else-if="existeDA === true" >
                                <v-expansion-panels v-model="activePanel3" accordion>
                                        <v-expansion-panel :key="derechos_agua.id"  v-for="derechos_agua in comp_derechoagua">
                                            <v-expansion-panel-header class="comp-list-header">
                                                <div>{{(derechos_agua.tipo_derecho_agua === 'SUBTERRANEA')?'subterráneo':'superficial'}} | Expediente {{derechos_agua.codigo_expediente}}</div>                                                                            
                                                <template v-slot:actions>
                                                    <v-icon v-if="cedeus_admin|| user && (user.institucion === 'DGA' || user.institucion === 'GORE')" color="#0B183A" @click.stop="editItem(derechos_agua.id,currentSSR, 'FormDA', 'da-edit')">mdi-pencil</v-icon>
                                                    <v-icon color="#0B183A">$expand</v-icon>                                                                                
                                                </template>
                                            </v-expansion-panel-header>
                                            <hr class="new-hr">
                                            <v-expansion-panel-content class="mt-2 comp-list-content">  
                                                <v-row>   
                                                    <v-col sm=12 class="col-space"><p class="view-label">Código de expediente: <span class="view-text">{{derechos_agua.codigo_expediente}}</span></p></v-col>                                            
                                                    <v-col sm=12 class="col-space"><p class="view-label">Provincia: <span class="view-text">{{derechos_agua.provincia}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Comuna: <span class="view-text">{{derechos_agua.comuna}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Localidad: <span class="view-text">{{derechos_agua.localidad}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Nombre oficial SSR: <span class="view-text">{{derechos_agua.nombre_ssr}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Tipo de asignación a SSR: <span class="view-text">{{derechos_agua.tipo_asignacion_ssr}}</span></p></v-col> 
                                                    <v-col sm=12 class="col-space"><p class="view-label">Número de solicitudes: <span class="view-text">{{derechos_agua.numero_solicitud}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Nombre del solicitante: <span class="view-text">{{derechos_agua.nombre_solicitante}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Unidad administrativa generadora de resolución, oficio, CBR: <span class="view-text">{{derechos_agua.unidad_resolucion_oficio_cbr}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Fecha de resolución: <span class="view-text">{{derechos_agua.fecha_resolucion}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Número de resolución: <span class="view-text">{{derechos_agua.numero_resolucion}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Toma de razón: <span class="view-text">{{derechos_agua.toma_razon}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Tipo del uso del derecho de agua: <span class="view-text">{{derechos_agua.tipo_uso_derecho_agua}}</span></p></v-col>  
                                                    <v-col sm=12 class="col-space"><p class="view-label">Tipo de derecho del agua: <span class="view-text">{{derechos_agua.tipo_derecho_agua}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Tipo de fuente: <span class="view-text">{{derechos_agua.tipo_fuente}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Fuente de origen del derecho de agua: <span class="view-text">{{derechos_agua.fuente_derecho_agua}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'" ><p class="view-label">Cuenca hidrológica: <span class="view-text">{{derechos_agua.cuenca}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'" ><p class="view-label">Subcuenca hidrológica: <span class="view-text">{{derechos_agua.subcuenca}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'" ><p class="view-label">Sub-subcuenca hidrológica: <span class="view-text">{{derechos_agua.sub_subcuenca}}</span></p></v-col>                                              
                                                    <v-col sm=12 class="col-space"><p class="view-label">Ejercicio del derecho: <span class="view-text">{{derechos_agua.ejercicio_derecho}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Definición del derecho de agua: <span class="view-text">{{derechos_agua.definicion_derecho_agua}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Caudal anual promedio (litros/segundo): <span class="view-text">{{derechos_agua.caudal_anual_promedio_ltrs_seg}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUPERFICIAL'" ><p class="view-label">Caudal ecológico promedio: <span class="view-text">{{derechos_agua.caudal_ecologico_promedio_ltrs_seg}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'" ><p class="view-label">Nombre del acuífero o sector hidrogeológico al que pertenece: <span class="view-text">{{derechos_agua.nombre_acuifero_sector_hidrogeologico}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'"><p class="view-label">Nombre del sector hidrogeológico de aprovechamiento común (CHAC): <span class="view-text">{{derechos_agua.nombre_shac}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'" ><p class="view-label">Volumen (m³): <span class="view-text">{{derechos_agua.volumen_m3}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'" ><p class="view-label">Radio (metros): <span class="view-text">{{derechos_agua.radio_mtrs}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space" v-if="derechos_agua.tipo_derecho_agua === 'SUBTERRANEA'" ><p class="view-label">Profundidad (metros): <span class="view-text">{{derechos_agua.profundidad_mtrs}}</span></p></v-col>  
                                                    <v-col sm=12 class="col-space"><p class="view-label">Detalles de convenio de gestión: <span class="view-text">{{derechos_agua.detalles_convenio_gestion}}</span></p></v-col>  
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
                               <div class="div-info-add" v-if="cedeus_admin|| user && (user.institucion === 'DGA' || user.institucion === 'GORE')"><v-btn class="add-component-btn" color="primary" @click.prevent="addComponents(currentSSR, null, 'da')" >AGREGAR DERECHO DE AGUA</v-btn> </div>
                                
                        </div>
                        <div class="box-info-view" v-else-if="$store.state.component.ssr_option === 'p'">
                            <h3 class="view-title">Nueva instalación</h3>
                            <v-expansion-panels v-model="activePanelP" accordion>
                                <v-expansion-panel>
                                    <v-expansion-panel-header class="comp-list-header">
                                        <div>{{proyecto.nombre_sistema}}</div>
                                        <template v-slot:actions>
                                            <v-icon v-if="cedeus_admin|| user && (user.institucion === 'GORE' || user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE' || (user.perfil === 'ADMIN' && user.institucion === ''))" color="#0B183A" @click.stop="editItem(currentProyect,currentSSR, 'Proyecto')">mdi-pencil</v-icon>
                                            <v-icon color="#0B183A">$expand</v-icon>                                        
                                        </template>
                                    </v-expansion-panel-header>
                                    <hr class="new-hr">
                                    <v-expansion-panel-content class="mt-2">  
                                        <v-row>                                           
                                            <v-col sm=12 class="col-space"><p class="view-label">Estado: <span class="view-text">{{proyecto.estado_ssr}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Fase de inversión en etapa de Diseño: <span class="view-text">{{proyecto.etapa_diseño}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Fecha de inicio etapa de Diseño: <span class="view-text">{{proyecto.fecha_inicio_diseño}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Fase de inversión en etapa de Ejecución: <span class="view-text">{{proyecto.etapa_ejecucion}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Fecha de inicio etapa de Ejecución: <span class="view-text">{{proyecto.fecha_inicio_ejecucion}}</span></p></v-col>                                            
                                            <v-col sm=12 class="col-space"><p class="view-label">Región: <span class="view-text">[{{proyecto.codigo_region}}] {{proyecto.region}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Provincia: <span class="view-text">[{{proyecto.codigo_provincia}}] {{proyecto.provincia}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Comuna: <span class="view-text">[{{proyecto.codigo_comuna}}] {{proyecto.comuna}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Localidad: <span class="view-text">[{{proyecto.codigo_localidad}}] {{proyecto.localidad}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Entidad rural: <span class="view-text">[{{proyecto.codigo_entidad_rural}}] {{proyecto.entidad_rural}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Fuente de financiación: <span class="view-text">{{proyecto.fuente_financiacion}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Monto de la financiación: <span class="view-text">{{proyecto.monto}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Año de inicio de la inversión: <span class="view-text">{{proyecto.año_inversion}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Número de arranques al período de evaluación: <span class="view-text">{{proyecto.numero_arranques}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Total de beneficiarios: <span class="view-text">{{proyecto.numero_beneficiarios}}</span></p></v-col>
                                            <v-col sm=12 class="col-space"><p class="view-label">Detalle: <span class="view-text">{{proyecto.detalle}}</span></p></v-col>                                
                                        </v-row>
                                    </v-expansion-panel-content>
                                </v-expansion-panel>
                            </v-expansion-panels>
                        </div>
                        <div class="box-info-view">
                            <br>
                            <h3 class="view-title">Iniciativas de Inversión</h3>
                            <p v-if="existeInversion === false" class="comp-message">No existen iniciativas de inversión relacionadoa</p>
                            <div v-else-if="existeInversion === true">
                                <v-expansion-panels v-model="activePanel4" accordion>
                                    <v-expansion-panel :key="iniciativas_inversion.id"  v-for="iniciativas_inversion in comp_inversion">
                                        <v-expansion-panel-header class="comp-list-header">
                                            <div>{{iniciativas_inversion.codigo_bip ? iniciativas_inversion.codigo_bip : 'SIN CÓDIGO BIP'}} | {{(iniciativas_inversion.nombre_sistema_proyectado)?iniciativas_inversion.nombre_sistema_proyectado:iniciativas_inversion.nombre_sistema_activo}}</div>
                                            <template v-slot:actions>
                                                <v-icon v-if="cedeus_admin|| user && ((user.institucion !== 'SISS' && user.institucion !== 'DGA')  || (user.perfil === 'ADMIN' && user.institucion === ''))" color="#0B183A" @click.stop="editItem(iniciativas_inversion.id,currentSSR,'FormInv', 'inv_'+$store.state.component.tipo_inv+'-edit')">mdi-pencil</v-icon>
                                                                                                                                                                                                                                                        
                                                <v-icon color="#0B183A">$expand</v-icon>                                        
                                            </template>
                                        </v-expansion-panel-header>
                                        <hr class="new-hr">
                                        <v-expansion-panel-content class="mt-2">  
                                            <v-row>  
                                                <div v-if="iniciativas_inversion.codigo_id_ssr_activa">
                                                    <v-col sm=12 class="col-space"><p class="view-label">Código activo: <span class="view-text">{{iniciativas_inversion.codigo_id_ssr_activa}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Nombre sistema activo: <span class="view-text">{{iniciativas_inversion.nombre_sistema_activo}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Estado activo: <span class="view-text">{{iniciativas_inversion.estado_inversion_activo}}</span></p></v-col>                                         
                                                </div>
                                                <div v-else-if="iniciativas_inversion.codigo_id_ssr_proyectado">
                                                    <v-col sm=12 class="col-space"><p class="view-label">Código proyectado: <span class="view-text">{{iniciativas_inversion.codigo_id_ssr_proyectado}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Nombre sistema proyectado: <span class="view-text">{{iniciativas_inversion.nombre_sistema_proyectado}}</span></p></v-col>
                                                    <v-col sm=12 class="col-space"><p class="view-label">Etapa proyectado: <span class="view-text">{{iniciativas_inversion.etapa_inversion_proyectado}}</span></p></v-col>                                                                                
                                                </div>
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
                            <div class="div-info-add" v-if="cedeus_admin|| user && (user.institucion !== 'SISS' && user.institucion !== 'DGA')"><v-btn class="add-component-btn" color="primary" @click.prevent="addComponents(currentSSR, currentProyect, 'inv_'+$store.state.component.tipo_inv)" >AGREGAR INICIATIVA DE INVERSIÓN</v-btn> </div>                          
                        </div>
                    </v-container>
                </v-col>
            </v-row>
        </v-container>           
    </div>
</template>


<script>
import LogoIcon from "@/assets/icons/logo_icon"
import L from 'leaflet'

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
            ssr_name:(this.$store.state.component.ssr_name)?this.$store.state.component.ssr_name:'SIN NOMBRE',
            title_view: null,
            currentProyect: (this.$store.state.component.id_proyect !== null)?this.$store.state.component.id_proyect:null,
            activePanel1: null,
            activePanel2: null,
            activePanel3: null,
            activePanelP: null,
            activePanel4: null,
            identificacion:{
                codigo_ssr: null,
                codigo_siapr: null,               
                nombre_sistema: null,
                rut: null,
                tipo_ssr: null,
                'año_inicio': null,
                numero_resolucion_sanitaria_funcionamiento: null,
                resolucion: null,               
                // estado: null,               
                clasificacion_ssr: null,
                tipologia_asentamiento: null,
                numero_resolucion_proyecto: null,
                numero_resolucion_renovacion: null,
                geometria_ssr: null                
            },  
            localizacion: {
                id: null,
                codigo_id_ssr_localiz: null,
                codigo_region: null,
                region: null,
                codigo_provincia: null,
                provincia: null,
                codigo_comuna: null,
                comuna: null,
                codigo_localidad: null,
                localidad: null,
                codigo_entidad_rural: null,
                entidad_rural: null,
                geometria_ssr: null
            },          
            administracion:{                
                codigo_id_ssr_admin: null,
                situacion_administracion: null,                
                tipo_operador: null,
                tipo_fondo_financiamiento: null,   
                mail: null,    
                nombre_contacto: null,                
                cargo_contacto: null,
                telefono_contacto: null,         
                entidades_financiadoras: null,               
                geometria_ssr: null
            },
            id_adm: null,
            poblacion_atendida:{
                codigo_id_ssr_pob_atendida : null,
                numero_arranques: null,
                numero_habitantes_abastecidos: null,
                cantidad_centros_educacion_beneficiarios: null,
                cantidad_centros_salud_beneficiarios: null,
                cantidad_equipamientos_bomberos_beneficiarios: null,
                cantidad_equipamientos_carabineros_beneficiarios: null,
                numero_equipamientos_totales: null,
                cantidad_equipamientos_comunitarios_beneficiarios: null,
                geometria_ssr: null
            },
            id_pa: null,
            info_pa: null,               
            proyecto:{
                nombre_sistema: null,
                codigo_id_ssr_proyectada: null, 
                situacion: null,
                fuente_financiacion: null,
                monto: null,
                "año_inversion": null,
                numero_arranques: null,
                numero_beneficiarios: null,
                detalle: null,
                codigo_region: null,
                region: null,
                codigo_provincia: null,
                provincia: null,
                codigo_comuna: null,
                comuna: null,
                codigo_localidad: null,
                localidad: null,
                codigo_entidad_rural: null,
                entidad_rural: null,
                estado_ssr: null,
                "etapa_diseño": null,
                "fecha_inicio_diseño": null,
                etapa_ejecucion: null,
                fecha_inicio_ejecucion: null,
                geometria_ssr: null
            },
            id_proy: null,  
            mapa:{
                zoom: 8, // Nivel de zoom del mapa                
                center: [-41.122151998904194, -73.04452483463459], // Coordenadas del centro del mapa
                tileLayerUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', // URL del proveedor de mapas (OpenStreetMap en este caso)
            },
            map:null,
            cedeus_admin: false,
            existeInfraestructura: '',                         
            comp_captacion: [],
            comp_almacenamiento: [],    
            comp_redes: [],
            comp_ptas: [],
            existeDA: '',     
            comp_derechoagua: [],   
            existeInversion: '',
            comp_inversion: [],
            tipo_inv: null,
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Registros activos', component: 'ListadoDatos', disabled: false },  
                { text: 'SSR', component: 'OptVer', disabled: true },             
            ],                       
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

        this.title_view = this.ssr_name;
        this.$store.commit("component/putTabActived", null);
        this.$store.commit("component/putTipoInv", null);    
        await this.statusTable(this.currentSSR);

        this.existeInfraestructura = (this.$store.state.component.status_data && (parseInt(this.$store.state.component.status_data.cap)+parseInt(this.$store.state.component.status_data.alm)+parseInt(this.$store.state.component.status_data.red)+parseInt(this.$store.state.component.status_data.pta)) > 0)?true:false;
        this.existeDA = (this.$store.state.component.status_data && (parseInt(this.$store.state.component.status_data.da) > 0))?true:false;
        this.existeInversion = (this.$store.state.component.status_data && (parseInt(this.$store.state.component.status_data.inv_a) + parseInt(this.$store.state.component.status_data.inv_p) > 0))?true:false;

        
        this.breadcrumbs_items[2].text = this.currentSSR;
        if(this.currentSSR && this.currentProyect){     
            this.loadProyect();  
            this.$store.commit("component/putTipoInv", 'p')          
        }
        else{          
            this.loadData();
            this.$store.commit("component/putTipoInv", 'a')
        }  
                  
        if(this.$store.state.component.status_data.inv_p > 0 || this.$store.state.component.status_data.inv_a > 0) {   this.loadInv();   }
          
            
        this.initMap();  
    },
    methods:{      
        volver(){  
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null);    
            this.$store.commit("component/putSSRoption", null);    
            this.$store.commit("component/changeComponent", 'ListadoDatos');     
            this.$emit('current-component','ListadoDatos')       
        },   
        async statusTable(ssr){
            await this.$axios.get('statusTables/?ssr='+ssr)
            .then(response => {     
                console.log(response.data)
                this.$store.commit("component/putStatusData", null); 
                this.$store.commit("component/putStatusData", response.data); 
            })
        },     
        initMap() {            
            L.Icon.Default.imagePath = '/leaflet/';
            this.map = L.map('map').setView(this.mapa.center, this.mapa.zoom);
            
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(this.map);
        },
        loadMarker(geom=null, opt=null, model=null, detail=null){     
            if(opt && opt !=='r'){                   
                L.marker([geom.coordinates[1],geom.coordinates[0]]).bindPopup(
                    `<div>
                        <span style="text-transform: uppercase;"><b>${model}</b></span>
                        ${detail !== null ? `<div style="margin-top: 0.2rem; text-align: center;"><span style="font-size: 11px;">${detail}</span></div>` : ''}
                    </div>`
                ).addTo(this.map);
                                               
            }
            else{                                            
                L.geoJSON(geom, {
                style: {
                        color: 'red',
                        weight: 2
                    }
                }).addTo(this.map);
            }
        },  
        async loadProyect(){
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("proyecto/" + this.currentProyect +"/", header)
                    .then((response) => {                            
                            this.currentProyect = response.data.id; 
                            this.proyecto.codigo_id_ssr_proyectada = response.data.codigo_id_ssr_proyectada; 
                            this.proyecto.nombre_sistema = (response.data.nombre_sistema)?response.data.nombre_sistema:'INSTALACIÓN SIN NOMBRE';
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
                            this.proyecto.codigo_region = response.data.codigo_region; 
                            this.proyecto.region = response.data.region; 
                            this.proyecto.codigo_provincia = response.data.codigo_provincia; 
                            this.proyecto.provincia = response.data.provincia; 
                            this.proyecto.codigo_comuna = response.data.codigo_comuna; 
                            this.proyecto.comuna = response.data.comuna; 
                            this.proyecto.codigo_localidad = response.data.codigo_localidad; 
                            this.proyecto.localidad = response.data.localidad; 
                            this.proyecto.codigo_entidad_rural = response.data.codigo_entidad_rural; 
                            this.proyecto.entidad_rural = response.data.entidad_rural; 
                            this.proyecto.estado_ssr = response.data.estado_ssr;
                            this.proyecto.geometria_ssr = response.data.geometria4326; 
                           

                            if(this.proyecto.geometria_ssr){
                                this.mapa.center[0] = this.proyecto.geometria_ssr.coordinates[1];
                                this.mapa.center[1] = this.proyecto.geometria_ssr.coordinates[0];
                                this.map.setView(this.mapa.center, this.mapa.zoom); 

                                this.loadMarker(this.proyecto.geometria_ssr,'p', 'Nueva Instalación');
                            }
                    });      
                }
        },
        async loadData(){           
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("identificacion/" + this.currentSSR +"/", header)
                    .then((response) => {  
                                             
                            this.currentSSR = response.data.codigo_ssr; 
                            this.identificacion.codigo_ssr = response.data.codigo_ssr; 
                            this.identificacion.codigo_siapr =response.data.codigo_siapr;                            
                            this.identificacion.nombre_sistema = (response.data.nombre_sistema)?response.data.nombre_sistema.toUpperCase():response.data.nombre_sistema; 
                            this.identificacion.rut = response.data.rut; 
                            this.identificacion.tipo_ssr = response.data.tipo_ssr; 
                            this.identificacion.año_inicio = response.data.año_inicio; 
                            this.identificacion.numero_resolucion_sanitaria_funcionamiento = response.data.numero_resolucion_sanitaria_funcionamiento;                            
                            this.identificacion.resolucion = response.data.resolucion;                            
                            // this.identificacion.estado = response.data.estado;                         
                            this.identificacion.clasificacion_ssr = response.data.clasificacion_ssr;                             
                            this.identificacion.tipologia_asentamiento = response.data.tipologia_asentamiento; 
                            this.identificacion.numero_resolucion_proyecto = response.data.numero_resolucion_proyecto;
                            this.identificacion.numero_resolucion_renovacion = response.data.numero_resolucion_renovacion;
                            this.identificacion.geometria_ssr = response.data.geometria4326;  
                                     
                            if(this.identificacion.geometria_ssr){
                                this.mapa.center[0] = this.identificacion.geometria_ssr.coordinates[1];
                                this.mapa.center[1] = this.identificacion.geometria_ssr.coordinates[0];
                                this.mapa.zoom = 9;
                                this.map.setView(this.mapa.center, this.mapa.zoom); 

                                this.loadMarker(this.identificacion.geometria_ssr,'p', 'Identificación');
                            }                            
                           
                            this.loadLoc();
                            if(this.$store.state.component.status_data.adm > 0) {   this.loadAdm(); }
                            if(this.$store.state.component.status_data.pa > 0)  {   this.loadPA();  }
                            if(this.$store.state.component.status_data.da > 0)  {   this.loadDA();  }
                            if(this.$store.state.component.status_data.cap > 0) {   this.loadCap(); }
                            if(this.$store.state.component.status_data.alm > 0) {   this.loadAlm(); }
                            if(this.$store.state.component.status_data.red > 0) {   this.loadRed(); }
                            if(this.$store.state.component.status_data.pta > 0) {   this.loadPta(); }
                    });      
                }
        },
        async loadLoc(){
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("localizacion/" + this.currentSSR + "/", header)
                    .then((response) => {  
                            var resp_loc = response.data;                              
                            this.localizacion.id = resp_loc.id;
                            this.localizacion.codigo_id_ssr_localiz = resp_loc.codigo_id_ssr_localiz;
                            this.localizacion.codigo_region = resp_loc.codigo_region;
                            this.localizacion.region = resp_loc.region;
                            this.localizacion.codigo_provincia = resp_loc.codigo_provincia;
                            this.localizacion.provincia = resp_loc.provincia;
                            this.localizacion.codigo_comuna = resp_loc.codigo_comuna;
                            this.localizacion.comuna = resp_loc.comuna;
                            this.localizacion.codigo_localidad = resp_loc.codigo_localidad;
                            this.localizacion.localidad = resp_loc.localidad;
                            this.localizacion.codigo_entidad_rural = resp_loc.codigo_entidad_rural;
                            this.localizacion.entidad_rural = resp_loc.entidad_rural;
                            this.localizacion.geometria_ssr = resp_loc.geometria4326;
                                                      
                    })
                    .catch(error =>{
                        console.log('error Localizacion')                     
                    })    
                }
        },
        async loadAdm(){
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("administracion/?ssr=" + this.currentSSR, header)
                    .then((response) => {  
                            var resp_adm = response.data[0]; 
                            this.id_adm = resp_adm.id;
                            this.administracion.codigo_id_ssr_admin = resp_adm.codigo_id_ssr_admin;
                            this.administracion.situacion_administracion = resp_adm.situacion_administracion;                        
                            this.administracion.tipo_operador = resp_adm.tipo_operador;  
                            this.administracion.tipo_fondo_financiamiento = resp_adm.tipo_fondo_financiamiento; 
                            this.administracion.nombre_contacto = (resp_adm.nombre_contacto)?resp_adm.nombre_contacto.toUpperCase():resp_adm.nombre_contacto; 
                            this.administracion.mail = (resp_adm.mail)?resp_adm.mail.toUpperCase():resp_adm.mail;                            
                            this.administracion.cargo_contacto = resp_adm.cargo_contacto; 
                            this.administracion.telefono_contacto = resp_adm.telefono_contacto;                             
                            this.administracion.entidades_financiadoras = resp_adm.entidades_financiadoras;
                            this.administracion.geometria_ssr = resp_adm.geometria_ssr;  
                                                      
                    })
                    .catch(error =>{
                        console.log('error Administración')                     
                    })    
                }
        },
        async loadPA(){
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("pobatendida/?ssr=" + this.currentSSR, header)
                    .then((response) => {  

                            var resp_pa = response.data[0];   
                            this.id_pa = resp_pa.id;
                            this.poblacion_atendida.codigo_id_ssr_pob_atendida = resp_pa.codigo_id_ssr_pob_atendida;
                            this.poblacion_atendida.numero_arranques = resp_pa.numero_arranques; 
                            this.poblacion_atendida.numero_habitantes_abastecidos = resp_pa.numero_habitantes_abastecidos; 
                            this.info_pa = (this.poblacion_atendida.numero_arranques)?'(Número de arranques al período de Evaluación * 3.1)':'';
                            this.poblacion_atendida.cantidad_centros_educacion_beneficiarios = resp_pa.cantidad_centros_educacion_beneficiarios; 
                            this.poblacion_atendida.cantidad_centros_salud_beneficiarios = resp_pa.cantidad_centros_salud_beneficiarios; 
                            this.poblacion_atendida.cantidad_equipamientos_bomberos_beneficiarios = resp_pa.cantidad_equipamientos_bomberos_beneficiarios; 
                            this.poblacion_atendida.cantidad_equipamientos_carabineros_beneficiarios = resp_pa.cantidad_equipamientos_carabineros_beneficiarios; 
                            this.poblacion_atendida.numero_equipamientos_totales = resp_pa.numero_equipamientos_totales;
                            this.poblacion_atendida.cantidad_equipamientos_comunitarios_beneficiarios = resp_pa.cantidad_equipamientos_comunitarios_beneficiarios;
                            this.poblacion_atendida.geometria_ssr = resp_pa.geometria_ssr;                            
                    })
                    .catch(error =>{
                        console.log('error Poblacion atendida')                     
                    })    
                }
        },
        async loadDA(){
            this.comp_derechoagua = [];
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

                                if(item.geometria4326){
                                    this.loadMarker(item.geometria4326,'p','Derechos de Agua', 'COD-EXP: '+item.codigo_expediente);
                                }
                            }); 
                    })
                    .catch(error =>{
                        console.log('error Derecho de Agua')                      
                    })    
                }
        },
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

                            if(item.geometria4326){
                                this.loadMarker(item.geometria4326,'p','Captacion', item.tipo_captacion);                          
                            }
                        });
                })
                .catch(error => {
                    console.log('error Captación')
                })     
            }
        },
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
                        
                        if(item.geometria4326){
                            this.loadMarker(item.geometria4326,'p','Almacenamiento', item.tipo_estanque);
                        } 
                    });                            
                                                                    
                                                            
                })
                .catch(error => {
                    console.log('error Almacenamiento')
                })   

            }
        },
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
                        if(item.geometria4326){                                
                            this.loadMarker(item.geometria4326,'r');
                        } 
                    });           
                })
                .catch(error => {
                    console.log('error Redes')
                })    
            }
        },
        async loadPta(){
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
                        if(item.geometria4326){
                            this.loadMarker(item.geometria4326,'p','Ptas',item.nombre_pta);                                                                    
                        }
                    });    
                })
                .catch(error => {
                    console.log('error Ptas')
                })  
            }
        },
         async loadInv(){     
            this.comp_inversion = [];          
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            let opt_inv = (this.$store.state.component.status_data && this.$store.state.component.status_data.inv_a > 0 && this.$store.state.component.status_data.inv_p === 0)?'a':'p';
            if (this.$auth.loggedIn !== null) {                    
                    await this.$axios.get("inversion/?ssr=" + this.currentSSR + '&opt='+opt_inv, header)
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
        editItem(id, code_ssr, comp, tab=null){
                this.$store.commit("component/putSSRcode", null);
                this.$store.commit("component/putIDProyect", null);            
                this.$store.commit("component/putID", null);      
                this.$store.commit("component/putTabActived", null);

                this.$store.commit("component/putSSRcode", code_ssr); 
                this.$store.commit("component/putTabActived", tab); 
                if(comp === 'Proyecto'){
                    this.$store.commit("component/putIDProyect", id); 
                }
                else{
                    if(comp === 'FormInv' && tab === 'inv_p-edit'){
                        this.$store.commit("component/putIDProyect", this.currentProyect);   
                    }
                    this.$store.commit("component/putID", id); 
                }           

                this.$store.commit("component/changeComponent", comp);     
                this.$emit('current-component', comp) 
        },
        addComponents(code_ssr, proy_id=null, tab=null){           
            this.$store.commit("component/putSSRcode", null);
            this.$store.commit("component/putIDProyect", null);            
            this.$store.commit("component/putID", null);      
            this.$store.commit("component/putTabActived", null);                   
            
            this.$store.commit("component/putSSRcode", code_ssr); 
            this.$store.commit("component/putTabActived", tab); 

            if(proy_id){
                this.$store.commit("component/putIDProyect", proy_id);
            }

            if(tab === 'inv_p'){
                this.$store.commit("component/changeComponent", 'ListadoProyInvs');     
                this.$emit('current-component', 'ListadoProyInvs') 
            }
            else{
                this.$store.commit("component/changeComponent", 'ListadoComps');     
                this.$emit('current-component', 'ListadoComps') 
            }

            
        }
    },
    watch:{   
        "$store.state.component.currentComponent": function(component){           
            this.$emit('current-component',component); 
        }
    }
}


</script>


<style lang="scss" scoped>
#map {
  height: 300px;
}
.box-info-view{
    margin-top: 2rem;
}
.col-space{
    padding-left: 0rem!important;
    padding-right: 0rem!important;
}
.view-title{   
    font-size: 25px;
    font-weight: 600!important;
    line-height: 38px;
    letter-spacing: 1.5px;
    text-align: left;
    margin-bottom: 0.5rem;
    color: #000000;
}

.new-hr{
    background-color: #D5D5D5;
    border: 1px solid transparent !important;
}
.theme--light, .theme--dark,.v-expansion-panels .v-expansion-panel {
	background-color: $lightGrey!important;   
}

.v-expansion-panel-header {		
	text-align: left;
    padding-left: 0rem!important;
    padding-right: 0rem!important;
	padding-bottom: 1rem !important;
}

.v-expansion-panel-content{
    margin-top: 1rem;
}

.v-expansion-panel-header > :not(.v-expansion-panel-header__icon) {
	font-family: 'Libre Franklin';
    font-style: normal;
    font-weight: 600;
    font-size: 1rem;
    line-height: 22px;   
    letter-spacing: 1px;
    text-transform: uppercase;
    color: $darkBlue;
    margin-left: 12px;
}

.v-expansion-panel-content__wrap {
	padding-left: 12px!important;
    padding-bottom: 60px!important;
}

.v-item-group{
    position: initial!important;
}

.view-label{
    color: $darkBlue;
    font-weight: 600;
}
.view-text{
    font-weight: 400!important;
}

.v-expansion-panel--active > .v-expansion-panel-header--active .v-expansion-panel-header__icon:not(.v-expansion-panel-header__icon--disable-rotate) .v-icon.mdi-pencil{
	transform: none !important;
}
.comp-list-header{
    text-align: left;
    color: $darkBlue;
    background-color: $lightGrey!important;
    background: $lightGrey!important;    
}
.context-box2{
    padding-bottom: 4rem;
}
.div-info-add{
    margin-top: 2rem;
}
.add-component-btn{
  border: 1px solid $darkBlue;
  background: linear-gradient(0deg, $darkBlue, $darkBlue),linear-gradient(0deg, $lightGrey, $lightGrey);
  color: white!important;
  text-transform: uppercase;
}

</style>