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
                             <p :style="{'visibility': (title_component === 'Editar registro')?'visible!important':'hidden!important'}" class="subtitle-2 user-subtitle">CÓDIGO SSR: <span class="user-subtitle-detail">{{currentSSR}}</span></p>                          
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
            <!-- <transition name="slide-fade" :duration="1000" >  && !loader_data  -->
            <v-row v-if="responseData !== true" style="background: #F5F5F5;" data-aos="fade-right" data-aos-duration="1000" >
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
                    <v-container align="justify" class="context-box2" fluid>
                        <v-form class="newdata-form" ref="formDatos" enctype="multipart/form-data">
                            <v-tabs-items v-model="tab">
                                <v-tab-item key=1 value="tab-1">
                                    <template>
                                        <div>  
                                            <v-expansion-panels v-model="activePanel1" accordion>
                                                <v-expansion-panel class="list-data-accordion" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE' || user.institucion === 'SUBDERE' /*|| user.institucion === 'SEREMI SALUD'*/)">
                                                    <v-expansion-panel-header>
                                                        <div>IDENTIFICACIÓN</div>
                                                        <template v-slot:actions><v-icon color="#0B183A">$expand</v-icon></template>
                                                    </v-expansion-panel-header>
                                                    <hr class="new-hr">
                                                    <v-expansion-panel-content class="mt-2">  
                                                        <v-row>
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'GORE')">      
                                                                <v-text-field                                
                                                                    v-model="identificacion.codigo_siapr"     
                                                                    @input="convertUpperIden('codigo_siapr')"                                                                          
                                                                    label="Código SIAPR"   
                                                                    class="label-fix-sm"                                
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>                                                                     
                                                                <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE' /* || user.institucion === 'SEREMI SALUD' */)">
                                                                <v-text-field                                
                                                                    v-model="identificacion.nombre_sistema" 
                                                                    @input="convertUpperIden('nombre_sistema')"  
                                                                    label="Nombre oficial del sistema*"
                                                                    class="label-fix-md"                                                             
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>  
                                                                <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE' /*|| user.institucion === 'SEREMI SALUD'*/)">
                                                                <v-text-field                                
                                                                    v-model="identificacion.rut"  
                                                                    @input="formatRutIden" 
                                                                    label="Rut (xxxxxxxx-x)" 
                                                                    class="label-fix-sm"                                                           
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>  
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE' /*|| user.institucion === 'SEREMI SALUD'*/)">
                                                                <v-select
                                                                    v-model="identificacion.tipo_ssr"                                                                            
                                                                    :items="items_tipo_ssr"
                                                                    label="Tipo de solución*"
                                                                    item-text="text"
                                                                    item-value="value"  
                                                                    class="label-fix-sm"                                                                             
                                                                    outlined                                                                            
                                                                >
                                                                <template v-slot:item="{ item }">
                                                                    <div style="color: #000000!important;">{{ item.text }}</div>
                                                                </template>
                                                                </v-select>                                                                                                                                               
                                                            </v-col>  
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE' /*|| user.institucion === 'SEREMI SALUD'*/)">                                                                     
                                                                    <v-text-field        
                                                                    v-model="identificacion.año_inicio"  
                                                                    label="Año de puesta en marcha"                                     
                                                                    type="text"                                        
                                                                    maxlength="4" 
                                                                    hint="Ejemplo: 2023"
                                                                    persistent-hint  
                                                                    class="label-fix-md"                                                                                                                                              
                                                                    outlined                                         
                                                                ></v-text-field>
                                                            </v-col>  
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin /*|| user && (user.institucion === 'SEREMI SALUD')*/">
                                                                <v-text-field                                
                                                                    v-model="identificacion.numero_resolucion_sanitaria_funcionamiento" 
                                                                    @input="convertUpperIden('numero_resolucion_sanitaria_funcionamiento')"  
                                                                    label="Número de resolución sanitaria (de funcionamiento)"                          
                                                                    class="label-fix-lg"   
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col> 
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE' || user.institucion === 'SUBDERE')">
                                                                <v-text-field                                
                                                                    v-model="identificacion.numero_resolucion_proyecto" 
                                                                    @input="convertUpperIden('numero_resolucion_proyecto')"  
                                                                    label="Número de resolución de proyecto"                          
                                                                    class="label-fix-lg" 
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col> 
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin || user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE' || user.institucion === 'SUBDERE')">
                                                                <v-text-field                                
                                                                    v-model="identificacion.numero_resolucion_renovacion" 
                                                                    @input="convertUpperIden('numero_resolucion_renovacion')"  
                                                                    label="Número de resolución de renovación"                          
                                                                    class="label-fix-lg" 
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>                                                                   
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin /*|| user && (user.institucion === 'SEREMI SALUD')*/">
                                                                <v-label>Resolución de funcionamiento al día</v-label>
                                                                <v-radio-group v-model="identificacion.resolucion" row>
                                                                    <v-radio label="Si" value="SI"></v-radio>
                                                                    <v-radio label="No" value="NO"></v-radio>
                                                                </v-radio-group>
                                                            </v-col>     
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                                <v-select
                                                                    v-model="identificacion.clasificacion_ssr"
                                                                    :items="items_clasificacion_ssr"
                                                                    label="Clasificación de los operadores de SSR"
                                                                    item-text="text"
                                                                    item-value="value"                                                                            
                                                                    class="label-fix-md2"  
                                                                    outlined                                                                            
                                                                >
                                                                <template v-slot:item="{ item }">
                                                                    <div style="color: #000000!important;">{{ item.text }}</div>
                                                                </template>
                                                                </v-select> 
                                                            </v-col> 
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                                <v-select
                                                                    v-model="identificacion.tipologia_asentamiento"
                                                                    :items="items_tipologia"
                                                                    label="Clasificación de la tipología de localidad"
                                                                    item-text="text"
                                                                    item-value="value"
                                                                    hint="Se refiere al tipo de concentración de la población rural"
                                                                    persistent-hint 
                                                                    class="label-fix-md2"                                                                               
                                                                    outlined                                                                            
                                                                >
                                                                <template v-slot:item="{ item }">
                                                                    <div style="color: #000000!important;">{{ item.text }}</div>
                                                                </template>
                                                                </v-select> 
                                                            </v-col> 
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'GORE')">                                   
                                                                <v-file-input                                                                            
                                                                    v-model="file_geometria_iden"                                      
                                                                    label="Geometría*"                                       
                                                                    outlined
                                                                    append-icon="mdi-paperclip-plus"  
                                                                    :accept="acceptedFormats"    
                                                                    :hint="hint"
                                                                    persistent-hint  
                                                                    class="label-fix-sm"                                
                                                                ></v-file-input>  
                                                                <div class="proyect-file-div" v-if="title_component === 'Editar registro' && identificacion.geometria_ssr">
                                                                    <span  :style="{'display': (title_component === 'Editar registro' && identificacion.geometria_ssr)?'block!important':'none!important'}">{{(identificacion.geometria_ssr)?'Geometría ingresada':''}}</span>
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
                                                            <v-col sm="12" align="center" :class="(user.institucion === 'GORE' /*|| user.institucion === 'SEREMI SALUD'*/) ? 'col-form-last-btn' : 'col-form-btn'">
                                                                <v-btn  type="outlined" color="link" @click.prevent="clean(user.institucion,'identificacion')">LIMPIAR</v-btn>
                                                                <v-btn v-if="!currentSSR && (user.institucion !== 'GORE' && user.institucion !== 'SEREMI SALUD')" class="section-insert-btn" @click.prevent="evalSectionIden(user.institucion,'iden','i')" :loading="loader_section_iden" :disabled="!validarFormulario(user.institucion, 'identificacion')">GUARDAR</v-btn>      
                                                                <v-btn v-if="currentSSR && (user.institucion !== 'GORE' && user.institucion !== 'SEREMI SALUD')" class="section-insert-btn" @click.prevent="evalSectionIden(user.institucion,'iden','u')" :loading="loader_section_iden">EDITAR</v-btn>                                                           
                                                                <v-btn  class="insert-btn"  v-if="(user.institucion !== 'GORE' && user.institucion !== 'SEREMI SALUD')" @click.prevent="nextStep('tab-1',1,null,user.institucion)" :loading="loader" :disabled="!validarFormulario(user.institucion, 'identificacion')">SIGUIENTE</v-btn>
                                                            </v-col>

                                                        </v-row>
                                                        
                                                    </v-expansion-panel-content>
                                                </v-expansion-panel> 
                                                <v-expansion-panel v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">
                                                    <v-expansion-panel-header>
                                                        <div>ADMINISTRACIÓN</div>
                                                        <template v-slot:actions><v-icon color="#0B183A">$expand</v-icon></template>
                                                    </v-expansion-panel-header>
                                                    <hr class="new-hr">
                                                    <v-expansion-panel-content class="mt-2">  
                                                        <v-row>
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">
                                                                <v-label>Situación de la administración</v-label>
                                                                <v-radio-group v-model="administracion.situacion_administracion" row>
                                                                    <v-radio label="Vigente" value="VIGENTE"></v-radio>
                                                                    <v-radio label="No Vigente" value="NO VIGENTE"></v-radio>
                                                                </v-radio-group>
                                                            </v-col>                                                                      
                                                                <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">
                                                                    <v-select
                                                                    v-model="administracion.tipo_operador"
                                                                    :items="items_operador"
                                                                    label="Tipo de operador SSR*"
                                                                    item-text="text"
                                                                    item-value="value"  
                                                                    class="label-fix-md"                                                                            
                                                                    outlined                                                                            
                                                                >
                                                                <template v-slot:item="{ item }">
                                                                    <div style="color: #000000!important;">{{ item.text }}</div>
                                                                </template>
                                                                </v-select>  
                                                            </v-col>  
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">
                                                                <v-select
                                                                    v-model="administracion.entidades_financiadoras"
                                                                    :items="items_entidad_financiadora"
                                                                    label="Entidad/es financiadora/s"
                                                                    item-text="text"
                                                                    item-value="value" 
                                                                    hint="Enlistar entidades con un / entre ellas. Ejemplo: DOH/Gore"
                                                                    persistent-hint  
                                                                    class="label-fix-md"                                                   
                                                                    outlined                                                                            
                                                                >
                                                                <template v-slot:item="{ item }">
                                                                    <div style="color: #000000!important;">{{ item.text }}</div>
                                                                </template>
                                                                </v-select>                                                                                                                                     
                                                            </v-col>                                                                                                                                      
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">                                                               
                                                                <v-select
                                                                    v-model="administracion.tipo_fondo_financiamiento"
                                                                    :items="items_tipo_fondo"
                                                                    label="Tipo de fondo financiamiento SSR"
                                                                    item-text="text"
                                                                    item-value="value"  
                                                                    class="label-fix-md2"                                                                           
                                                                    outlined                                                                            
                                                                >
                                                                <template v-slot:item="{ item }">
                                                                    <div style="color: #000000!important;">{{ item.text }}</div>
                                                                </template>
                                                                </v-select>                                                                       
                                                            </v-col>                                                                                                                                                                                                   
                                                        </v-row> 
                                                        <v-row>
                                                            <v-col sm="12" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')" ><span class="sub-2">CONTACTO</span></v-col>
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">
                                                                <v-text-field                                
                                                                    v-model="administracion.nombre_contacto"  
                                                                    @input="convertUpperAdm('nombre_contacto')" 
                                                                    label="Nombre de contacto"       
                                                                    class="label-fix-md"                                                     
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">
                                                                <v-text-field                                
                                                                    v-model="administracion.mail"  
                                                                    @input="convertUpperAdm('mail')" 
                                                                    label="Mail de contacto"  
                                                                    class="label-fix-sm"                                                        
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">
                                                                <v-text-field                                
                                                                    v-model="administracion.cargo_contacto" 
                                                                    @input="convertUpperAdm('cargo_contacto')"  
                                                                    label="Cargo contacto"   
                                                                    class="label-fix-sm"                                                         
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR' || user.institucion === 'SUBDERE')">
                                                                <v-text-field                                
                                                                    v-model="administracion.telefono_contacto"  
                                                                    label="Teléfono de contacto"         
                                                                    class="label-fix-md"                                                   
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>
                                                        </v-row>
                                                        <v-row> 
                                                            <v-col sm="12" align="center" :class="(user.institucion === 'SUBDERE') ? 'col-form-last-btn' : 'col-form-btn'" >
                                                                <v-btn  type="outlined" color="link" @click.prevent="clean(user.institucion,'administracion')">LIMPIAR</v-btn>
                                                                <v-btn  v-if="!currentSSR" class="section-insert-btn"  color="success" @click.prevent="evalSectionAdm(user.institucion,'adm','i')" :loading="loader_section_adm" :disabled="!validarFormulario(user.institucion, 'administracion')">GUARDAR</v-btn>        
                                                                <v-btn  v-if="currentSSR && currentID" class="section-insert-btn"  color="success" @click.prevent="evalSectionAdm(user.institucion,'adm','u')" :loading="loader_section_adm" >EDITAR</v-btn>                                                          
                                                                <v-btn v-if="user && user.institucion!=='SUBDERE'"  class="insert-btn"  color="success" @click.prevent="nextStep('tab-1',2)" :loading="loader" :disabled="!validarFormulario(user.institucion, 'administracion')">SIGUIENTE</v-btn>
                                                            </v-col>

                                                        </v-row>
                                                        
                                                    </v-expansion-panel-content>
                                                </v-expansion-panel>   
                                                <v-expansion-panel v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                    <v-expansion-panel-header>
                                                        <div>POBLACIÓN ATENDIDA</div>
                                                        <template v-slot:actions><v-icon color="#0B183A">$expand</v-icon></template>
                                                    </v-expansion-panel-header>
                                                    <hr class="new-hr">
                                                    <v-expansion-panel-content class="mt-2">  
                                                        <v-row>
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                                <v-text-field                                
                                                                    v-model="poblacion_atendida.numero_arranques"  
                                                                    label="Número de arranques al período de evaluación*" 
                                                                    class="label-fix-lg" 
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>
                                                                <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                                <v-text-field                                
                                                                    v-model="poblacion_atendida.cantidad_centros_educacion_beneficiarios"  
                                                                    label="Cantidad de centros de educación beneficiarios del SSR" 
                                                                    class="label-fix-lg"    
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>  
                                                                <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                                <v-text-field                                
                                                                    v-model="poblacion_atendida.cantidad_centros_salud_beneficiarios"  
                                                                    label="Cantidad de centros de salud beneficiarios del SSR"    
                                                                    class="label-fix-lg"  
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>                                                                        
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                                <v-text-field                                
                                                                    v-model="poblacion_atendida.cantidad_equipamientos_bomberos_beneficiarios"  
                                                                    label="Cantidad de equipamientos de bomberos beneficiarios del SSR"  
                                                                    class="label-fix-lg" 
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col>  
                                                                <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                                <v-text-field                                
                                                                    v-model="poblacion_atendida.cantidad_equipamientos_carabineros_beneficiarios"  
                                                                    label="Cantidad de equipamientos de carabineros beneficiarios del SSR"  
                                                                    class="label-fix-lg"   
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col> 
                                                            <v-col sm="12" md="6" class="col-form-space" v-if="cedeus_admin|| user && (user.institucion === 'SUBSSR')">
                                                                <v-text-field                                
                                                                    v-model="poblacion_atendida.cantidad_equipamientos_comunitarios_beneficiarios"  
                                                                    label="Cantidad de equipamientos comunitarios beneficiarios del SSR"   
                                                                    class="label-fix-lg" 
                                                                    outlined          
                                                                ></v-text-field>
                                                            </v-col> 
                                                            <v-col sm="12" align="center" :class="(cedeus_admin|| user && (user.institucion === 'SUBSSR')) ? 'col-form-last-btn' : 'col-form-btn'">
                                                                <v-btn  type="outlined" color="link" @click.prevent="clean(user.institucion,'poblacion_atendida')">LIMPIAR</v-btn>
                                                                <v-btn v-if="!currentSSR" class="section-insert-btn"  color="success" @click.prevent="evalSectionPA(user.institucion,'pa','i')" :loading="loader_section_pa" :disabled="!validarFormulario(user.institucion, 'poblacion_atendida')">GUARDAR</v-btn>          
                                                                <v-btn v-if="currentSSR && currentID" class="section-insert-btn"  color="success" @click.prevent="evalSectionPA(user.institucion,'pa','u')" :loading="loader_section_pa">EDITAR</v-btn>                                                                                                                  
                                                            </v-col>
                                                        </v-row>                                                                
                                                    </v-expansion-panel-content>
                                                </v-expansion-panel>                                                                                                                                                                              
                                            </v-expansion-panels>
                                        </div>
                                    </template>                                           
                                </v-tab-item>  
                            </v-tabs-items>
                            <v-row>
                                <v-col sm="12" align="center" style="padding-top:3rem;">  
                                    <v-btn  v-if="currentID && currentSSR" type="outlined" class="comp-btn-2" color="link" @click.prevent="goComponent(back_component)">CANCELAR</v-btn>                                          
                                    <v-btn  v-if="!currentSSR" class="insert-btn"  color="success" @click.prevent="evalData(user.institucion,'i')" :loading="loader_submit" >CREAR REGISTRO</v-btn>    <!--:disabled="!user || !validarFormulario(user.institucion)"  -->                                 
                                    <v-btn v-if="currentSSR"   class="insert-btn"  color="success" @click.prevent="evalData(user.institucion,'u')" :loading="loader_submit">GUARDAR CAMBIOS</v-btn>
                                </v-col>
                            </v-row>
                        </v-form>
                    </v-container>
                </v-col>
            </v-row>
            <!-- </transition> -->
            <!-- INSERTAR LOADING FORM AQUI-->
            <!-- <LoaderForm :loader_data="loader_data" /> -->
            <transition name="fade"> 
                <v-row v-if="responseData===true" style="background: #F5F5F5;">
                    <v-col cols=12 class="new-data-box">
                        <SuccessMessage :user="user" :message="responseDataMessage" :currentSSR="currentSSR" :btn_option="btn_option" :ssr_name="identificacion.nombre_sistema" :opt="opt" />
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
            currentSSR: (this.$store.state.component.ssr_code !== null)?this.$store.state.component.ssr_code:null,
            currentID: (this.$store.state.component.id !== null)?this.$store.state.component.id:null,
            title_component: (this.$store.state.component.ssr_code === null)?"Crear nuevo registro":"Editar registro",         
            tab: 'tab-1',
            activePanel1: (this.$store.state.component.tab_actived === 1 || this.$store.state.component.tab_actived === 2 || this.$store.state.component.tab_actived === 3)?parseInt(this.$store.state.component.tab_actived)-1:null,                  
            hint: "Sólo admite formatos .gpx, .kml y .zip (que comprime un shapefile)",
            acceptedFormats: ".zip,.kml,.gpx",           
            loader_data: false,    
            dialogR: false, 
            dialogTR: false, 
            cedeus_admin: false,
            identificacion:{
                codigo_ssr: null,  
                gid: 0,              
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
            file_geometria_iden: null,
            geometria_ssr_old: null,
            iden_response: null,
            responseIden: null,
            administracion:{                
                codigo_id_ssr_admin: null,
                situacion_administracion: null,                
                tipo_operador: null,
                tipo_fondo_financiamiento: null,   
                mail: null,    
                nombre_contacto: null,                
                cargo_contacto: null,
                telefono_contacto: null,         
                entidades_financiadoras: null   
            },
            id_adm: null,
            responseAdm: null,
            poblacion_atendida:{
                codigo_id_ssr_pob_atendida : null,
                numero_arranques: null,
                numero_habitantes_abastecidos: null,
                cantidad_centros_educacion_beneficiarios: null,
                cantidad_centros_salud_beneficiarios: null,
                cantidad_equipamientos_bomberos_beneficiarios: null,
                cantidad_equipamientos_carabineros_beneficiarios: null,                
                cantidad_equipamientos_comunitarios_beneficiarios: null                
            },
            id_pa: null,
            responsePA: null,        
            items_tipo_ssr:[
                { text: 'ABASTO', value: 'ABASTO' },
                { text: 'AGUA PREDIAL', value: 'AGUA PREDIAL' },
                { text: 'ALCANTARILLADO', value: 'ALCANTARILLADO' },
                { text: 'SSR', value: 'SSR' },
                { text: 'COLECTIVO PARTICULAR', value: 'COLECTIVO PARTICULAR' },
                { text: 'POZO', value: 'POZO' }
            ],                     
            items_clasificacion_ssr:[
                { text: 'MAYOR', value: 'MAYOR' },
                { text: 'MEDIANO', value: 'MEDIANO' },
                { text: 'MENOR', value: 'MENOR' },
                { text: 'SIN CLASIFICACIÓN PROVISIONAL', value: 'SIN CLASIFICACIÓN PROVISIONAL' }
            ], 
            items_tipologia:[
                {text: 'CONCENTRADO', value: 'CONCENTRADO' },
                { text: 'DISPERSO', value: 'DISPERSO' },
                { text: 'SEMICONCENTRADO', value: 'SEMICONCENTRADO' },
            ],  
            items_operador:[
                { text: 'COMITE', value: 'COMITE' },
                { text: 'COLECTIVO PRIVADO', value: 'COLECTIVO PRIVADO' },
                { text: 'COOPERATIVA', value: 'COOPERATIVA' },
                { text: 'MUNICIPALIDAD', value: 'MUNICIPALIDAD' }
            ],
            items_tipo_fondo:[
                { text: 'FNDR', value: 'FNDR' },
                { text: 'FRIL', value: 'FRIL' },
                { text: 'MUNICIPAL', value: 'MUNICIPAL' },
                { text: 'PRIVADO', value: 'PRIVADO' },
                { text: 'SECTORIAL MOP', value: 'SECTORIAL MOP' },
                { text: 'SECTORIAL SUBDERE', value: 'SECTORIAL SUBDERE' }               
            ],
            items_entidad_financiadora:[
                { text: 'GORE LOS LAGOS', value: 'GORE LOS LAGOS' },
                { text: 'MOP', value: 'MOP' },
                { text: 'MUNICIPAL', value: 'MUNICIPAL' },
                { text: 'PRIVADO', value: 'PRIVADO' },
                { text: 'SUBDERE', value: 'SUBDERE ' }               
            ],     
            items_entidad_financiadora:[
                { text: 'GORE LOS LAGOS', value: 'GORE LOS LAGOS' },
                { text: 'MOP', value: 'MOP' },
                { text: 'MUNICIPAL', value: 'MUNICIPAL' },
                { text: 'PRIVADO', value: 'PRIVADO' },
                { text: 'SUBDERE', value: 'SUBDERE ' }               
            ],                    
            loader_section_iden: false,    
            loader_section_adm: false,  
            loader_section_pa: false,                   
            loader_submit: false,
            loader: null,
            cont_action: 0,
            validation_action: [],            
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Crear registro', component: 'SelectRegister', disabled: false },  
                { text: 'En funcionamiento', component: 'Dato', disabled: true },             
            ],
            success_admin_subssr: 3,
            success_subdere: 2,             
            success_gore_salud: 1,
            responseData: false,
            responseDataMessage: '',
            btn_option: true,
            opt: 'i',
            back_component: 'OptVer'
                                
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
        //Corregir breadcumbs
        if(this.user.institucion === 'DGA' || this.user.institucion === 'SEREMI SALUD'){
            this.breadcrumbs_items = [];        
            this.breadcrumbs_items.push({ text: 'Inicio', component: 'Home', disabled: false }, 
                { text: 'Crear registro', component: 'Dato', disabled: true }
            )
            // const lastIndex = this.breadcrumbs_items.length - 1;    
            // console.log('lastIndex: '+lastIndex)        
            // if (lastIndex >= 0) {           
            //     this.breadcrumbs_items.splice(lastIndex, 1);
            //     this.breadcrumbs_items[1].component = 'Dato';
            //     this.breadcrumbs_items[1].disabled = true;              
            // }
                    
        }

        if(this.currentSSR && this.currentID){           
            this.breadcrumbs_items = [];
            this.breadcrumbs_items.push({ text: 'Registros activos', component: 'ListadoDatos', disabled: false }, 
                { text: this.currentSSR, component: 'OptVer', disabled: false }, 
                { text: 'Editar registro', component: 'Dato', disabled: true }
            )
            await this.statusTable(this.currentSSR);
            this.loadData();
        }
    },
    methods:{        
        clean(institucion, step_name){
            switch(institucion){
                case 'GORE':
                    this.cleanGORE(step_name);
                    break;                
                case 'SUBSSR':
                    this.cleanSUBSSR(step_name);
                    break;
                case 'SEREMI SALUD':
                    this.cleanSEREMI(step_name);
                    break;
                case 'SUBDERE':
                    this.cleanSUBDERE(step_name);
                    break;
                default:
                    this.cleanFull(step_name);
                    break;
            }
        },
        cleanGORE(step_name){
            switch(step_name){
                case 'identificacion':
                    // this.identificacion.estado = null;
                    this.identificacion.numero_resolucion_proyecto = null;
                    this.identificacion.codigo_siapr = null;  
                    this.file_geometria_iden = null;
                    break;                
            }
        },       
        cleanSUBSSR(step_name){
            switch(step_name){
                case 'identificacion':
                    this.identificacion.nombre_sistema = null;
                    this.identificacion.rut = null;
                    this.identificacion.tipo_ssr = null;
                    this.identificacion.año_inicio = null;                  
                    this.identificacion.clasificacion_ssr = null;
                    this.identificacion.tipologia_asentamiento = null;  
                    this.identificacion.numero_resolucion_proyecto = null;
                    // this.identificacion.estado = null;   
                    this.identificacion.geometria_ssr = null;
                    this.file_geometria_iden = null;
                    break;
                case 'administracion':
                    this.administracion.situacion_administracion = null;
                    this.administracion.tipo_operador = null;
                    this.administracion.entidades_financiadoras = null; 
                    this.administracion.tipo_fondo = null;
                    this.administracion.nombre_contacto = null;
                    this.administracion.mail = null;
                    this.administracion.cargo_contacto = null;
                    this.administracion.telefono_contacto = null;                            
                    break; 
                case 'poblacion_atendida':                    
                    this.poblacion_atendida.numero_arranques = null;
                    this.poblacion_atendida.numero_habitantes_abastecidos = null;
                    this.poblacion_atendida.cantidad_centros_educacion_beneficiarios = null;
                    this.poblacion_atendida.cantidad_centros_salud_beneficiarios = null;
                    this.poblacion_atendida.cantidad_equipamientos_bomberos_beneficiarios = null;
                    this.poblacion_atendida.cantidad_equipamientos_carabineros_beneficiarios = null;                    
                    this.poblacion_atendida.cantidad_equipamientos_comunitarios_beneficiarios = null;
                    break;  
            }
        },
        cleanSEREMI(step_name){
            if(step_name === 'identificacion'){
                this.identificacion.nombre_sistema = null;
                this.identificacion.rut = null;
                this.identificacion.tipo_ssr = null;
                this.identificacion.año_inicio = null; 
                this.identificacion.numero_resolucion_sanitaria_funcionamiento = null;
                this.identificacion.resolucion = null;  
                this.identificacion.numero_resolucion_renovacion = null;
            }          
        },
        cleanSUBDERE(step_name){
            if(step_name === 'identificacion'){
                this.identificacion.nombre_sistema = null;
                this.identificacion.rut = null;
                this.identificacion.tipo_ssr = null;
                this.identificacion.año_inicio = null; 
                // this.identificacion.estado = null;         
            }
            else{
                this.administracion.situacion_administracion = null;
                this.administracion.tipo_operador = null;
                this.administracion.entidades_financiadoras = null;   
                this.administracion.tipo_fondo = null;   
                this.administracion.nombre_contacto = null;
                this.administracion.mail = null;
                this.administracion.cargo_contacto = null;
                this.administracion.telefono_contacto = null;            
            }
        },
        cleanFull(step_name){
            switch(step_name){
                case 'identificacion':
                    this.identificacion.codigo_siapr = null;                    
                    this.identificacion.nombre_sistema = null;
                    this.identificacion.rut = null;
                    this.identificacion.tipo_ssr = null;
                    this.identificacion.año_inicio = null; 
                    this.identificacion.numero_resolucion_sanitaria_funcionamiento = null;
                    this.identificacion.resolucion = null;                    
                    // this.identificacion.estado = null;                    
                    this.identificacion.clasificacion_ssr = null;
                    this.identificacion.tipologia_asentamiento = null;  
                    this.identificacion.numero_resolucion_proyecto = null;
                    this.identificacion.numero_resolucion_renovacion = null;
                    this.identificacion.geometria_ssr = null;
                    this.file_geometria_iden = null;              
                    break;
                case 'administracion':                    
                    this.administracion.situacion_administracion = null;                   
                    this.administracion.tipo_operador = null;                    
                    this.administracion.entidades_financiadoras = null;
                    this.administracion.tipo_fondo = null;
                    this.administracion.nombre_contacto = null;
                    this.administracion.mail = null;
                    this.administracion.cargo_contacto = null;
                    this.administracion.telefono_contacto = null;           
                    break;
                case 'poblacion_atendida':
                    this.poblacion_atendida.numero_arranques = null;
                    this.poblacion_atendida.numero_habitantes_abastecidos = null;
                    this.poblacion_atendida.cantidad_centros_educacion_beneficiarios = null;
                    this.poblacion_atendida.cantidad_centros_salud_beneficiarios = null;
                    this.poblacion_atendida.cantidad_equipamientos_bomberos_beneficiarios = null;
                    this.poblacion_atendida.cantidad_equipamientos_carabineros_beneficiarios = null;                    
                    this.poblacion_atendida.cantidad_equipamientos_comunitarios_beneficiarios = null;
                    break;                
            }

        },
        validarFormulario(institucion, step_name){
            switch(institucion){
                case 'GORE':
                    return this.valFormGORE(step_name);
                    break;               
                case 'SUBSSR':
                    return this.valFormSUBSSR(step_name);
                    break;
                case 'SEREMI SALUD':
                    return this.valFormSEREMI(step_name);
                    break;
                case 'SUBDERE':
                    return this.valFormSUBDERE(step_name);
                    break;
                default:
                    return this.valFormFull(step_name);
                    break;
            }
        },
        valFormGORE(step_name) { 
            switch(step_name){
                case 'identificacion':
                    return this.file_geometria_iden;
                    break;                
            }
        },       
        valFormSUBSSR(step_name){
            switch(step_name){
                case 'identificacion':
                    return this.identificacion.nombre_sistema && this.identificacion.tipo_ssr && this.file_geometria_iden;
                    break;
                case 'administracion':
                    return this.administracion.tipo_operador;  
                    break; 
                case 'poblacion_atendida':                    
                    return  this.poblacion_atendida.numero_arranques;
                    break;  
            }
        },
        valFormSEREMI(step_name){
            if(step_name === 'identificacion'){
                return this.identificacion.nombre_sistema && this.identificacion.tipo_ssr;
            }                     
        },
        valFormSUBDERE(step_name){
            if(step_name === 'identificacion'){
                return this.identificacion.nombre_sistema && this.identificacion.tipo_ssr;
            }
            else{
                return this.administracion.tipo_operador;  
            }
        },   
        valFormFull(step_name){
             switch(step_name){
                case 'identificacion':
                    return  this.identificacion.nombre_sistema && this.identificacion.tipo_ssr;
                    break;
                case 'administracion':
                    return this.administracion.tipo_operador; 
                    break;
                case 'poblacion_atendida':
                    return  this.poblacion_atendida.numero_arranques;
                    break;  
                default:
                    return  this.identificacion.nombre_sistema && this.identificacion.tipo_ssr && this.administracion.tipo_operador && this.poblacion_atendida.numero_arranques; 
                    break;
            } 
        },            
        nextStep(tab_name, step_num, final_step = null, institucion = null){            
            
            if(institucion){
                switch(institucion){
                    case 'SUBSSR':
                        if(step_num === 3){
                            final_step = 1;
                            tab_name = 'tab-2';
                            step_num = 0;
                        }                       
                        break;
                    case 'SEREMI SALUD':
                        if(step_num === 1){
                            final_step = 1;
                            tab_name = 'tab-2';
                            step_num = 0;
                        }                        
                        break;
                }
            } 
                    
            if(tab_name === 'tab-1'){   this.activePanel1 = step_num;   }           

            if(final_step === 1){
                this.tab = tab_name;                
            }           
        },
        goTab(tab_num){
            this.tab = tab_num;
        },
        async statusTable(ssr){
            // console.log('statusTable')
            await this.$axios.get('statusTables/?ssr='+ssr)
            .then(response => {    
                this.$store.commit("component/putStatusData", null); 
                this.$store.commit("component/putStatusData", response.data); 
            })
        },
        goComponent(val){
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null); 
            this.$store.commit("component/putStatusData", null); 
            this.$store.commit("component/putID", null); 
            this.$store.commit("component/putSSRoption", null); 
            this.$store.commit("component/putTabActived", null); 

            if(val === 'OptVer'){
                this.$store.commit("component/putSSRoption", 'i'); 
            }

            this.$store.commit("component/putSSRcode", this.currentSSR);  
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
        },
        eliminarGeom(){
           this.identificacion.geometria_ssr = null;
        },
        convertUpperIden(propiedad){            
            let inputValue = this.identificacion[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.identificacion[propiedad] = inputValue;
        },
        convertUpperAdm(propiedad){ 
            let inputValue = this.administracion[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.administracion[propiedad] = inputValue;
        },
        convertUpperPA(propiedad){  
            let inputValue = this.poblacion_atendida[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.poblacion_atendida[propiedad]= inputValue;                                  
        },  
        convertUpperInv(propiedad){  
            let inputValue = this.iniciativas_inversion[propiedad]
            inputValue = inputValue.replace(/á|é|í|ó|ú/gi, '');
            inputValue = inputValue.toUpperCase();
            this.iniciativas_inversion[propiedad]= inputValue;                                  
        },              
        formatRutIden() {
            let rutFormateado = this.identificacion.rut.replace(/[^\d-]/g, '');
            // Dividir el RUT en parte del número y dígito verificador
            
            if(this.identificacion.rut.indexOf('k') !== -1){
                rutFormateado += 'K';
            }
            let partes = rutFormateado.split('-');
            
            // Formatear la parte del número con puntos
            partes[0] = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            
            // Volver a unir la parte del número y el dígito verificador
            rutFormateado = partes.join('-');            
            
            // Actualizar el valor del modelo con el RUT formateado
            this.identificacion.rut = rutFormateado;            
        }, 
        async loadData(){
            await this.loadIden();
            if(this.cedeus_admin || (this.user && (this.user.institucion === 'SUBDERE' || this.user.institucion === 'SUBSSR'))){ 
                if(this.$store.state.component.status_data.adm > 0) {   this.loadAdm(); }
            }  
            if(this.cedeus_admin || (this.user && (this.user.institucion === 'SUBSSR'))){
                if(this.$store.state.component.status_data.pa > 0)  {   this.loadPA();   }            
            }
        },   
        evalData(institucion, opt){                     
            this.loader_submit = true;       
            var validationError = [];
            switch(institucion){
                case 'GORE':
                    if(!this.file_geometria_iden){validationError.push('Geometría requerida');}                      
                    break;                
                case 'SUBSSR':
                    if(!this.identificacion.nombre_sistema){validationError.push('Nombre del sistema requerido');}                    
                    if(!this.identificacion.tipo_ssr){validationError.push('Tipo de solución requerida');}
                    if(!this.file_geometria_iden){validationError.push('Geometría requerida');}                    
                    if(!this.administracion.tipo_operador){validationError.push('Tipo de operador requerido');}                    
                    if(!this.poblacion_atendida.numero_arranques){validationError.push('Número de arranques requerido');}  
                    break;
                case 'SEREMI SALUD':
                    if(!this.identificacion.nombre_sistema){validationError.push('Nombre del sistema requerido');}                    
                    if(!this.identificacion.tipo_ssr){validationError.push('Tipo de solución requerida');}   
                    break;
                case 'SUBDERE':
                    if(!this.identificacion.nombre_sistema){validationError.push('Nombre del sistema requerido');}                    
                    if(!this.identificacion.tipo_ssr){validationError.push('Tipo de solución requerida');}                    
                    if(!this.administracion.tipo_operador){validationError.push('Tipo de operador requerido');}                    
                    break;
                default:
                    if(!this.identificacion.nombre_sistema){validationError.push('Nombre del sistema requerido');}                    
                    if(!this.identificacion.tipo_ssr){validationError.push('Tipo de solución requerida');}
                    if(!this.file_geometria_iden){validationError.push('Geometría requerida');}                    
                    if(!this.administracion.tipo_operador){validationError.push('Tipo de operador requerido');}                       
                    if(!this.poblacion_atendida.numero_arranques){validationError.push('Número de arranques requerido');}  
                    break;
            }
            this.cont_action = 0;            
            if(opt === 'i'){                  
                this.saveData(institucion,validationError);
            }
            else{ 
                this.editData(institucion);                    
            }            
        },         
        async saveData(institucion, v_errores){  
            var validationError = v_errores;
            this.messageError =  ""; 

            //  this.currentSSR = 'SSR10598';
            //  this.responseData = true;
            //  this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO';  
            //  return;

            if(validationError.length === 0){ 
                    
                try{
                    this.responseIden = await this.saveSectionIden('full',validationError,this.loader_section_iden)
                    if( this.responseIden.status === 'success'){
                        this.cont_action++;

                        var id_new_ssr =  this.responseIden.ssr;
                        this.currentSSR = id_new_ssr;

                        if(this.cedeus_admin || (this.user && (this.user.institucion === 'SUBDERE' || this.user.institucion === 'SUBSSR'))){                             
                               this.responseAdm = await this.saveSectionAdm(id_new_ssr,'full',[],this.loader_section_adm);
                               if(this.responseAdm.status === 'success'){ this.cont_action++;}                           
                        }  

                        if(this.cedeus_admin || (this.user && (this.user.institucion === 'SUBSSR'))){                            
                            this.responsePA = await this.saveSectionPA(id_new_ssr,'full',[],this.loader_section_pa);
                            if(this.responsePA.status === 'success'){ this.cont_action++;}   
                        }
                        
                        this.responseData = false;

                        if( (institucion === 'GORE' || institucion === 'SEREMI SALUD' && this.cont_action === this.success_gore_salud) ||      
                            (institucion === 'SUBDERE' && this.cont_action === this.success_subdere) ||                     
                            (this.cedeus_admin === true || institucion === 'SUBSSR' && this.cont_action === this.success_count_admin_subssr)){
                                this.responseData = true;
                        }
                        
                        this.loader_submit = false;
                        if(this.responseData){     
                            this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO';
                        }
                        else{
                            this.$toast.error('Error al ingresar registro')              
                            return false;
                        }

                    }
                    else{
                        this.loader_submit = false;               
                        this.$toast.error('Ha ocurrido un error al guardar sección principal')  
                    }  
                }
                catch(error){                   
                    this.loader_submit = false;
                    this.$toast.error('Error al intentar ingresar registro');  
                    console.log(error)
                }
            
               
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
               
               this.loader_submit = false;
               this.$toast.error(this.messageError)
            }
                   
        },   
        async editData(institucion){
            this.loader_submit = true;
            var validationError = [];
            this.messageError =  "";  
            var editresposeData = false; 
            
            if(validationError.length === 0){
                try{              
                        this.responseIden = await this.editSectionIden('full',[],this.loader_section_iden)                      
                        if(this.responseIden.status === 'success'){
                            this.cont_action++;

                            if(this.cedeus_admin || (this.user && (this.user.institucion === 'SUBDERE' || this.user.institucion === 'SUBSSR'))){                                
                                this.responseAdm = await this.editSectionAdm('full',[],this.loader_section_adm);
                                if(this.responseAdm.status === 'success'){ this.cont_action++;}                                
                            }  

                            if(this.cedeus_admin || (this.user && (this.user.institucion === 'SUBSSR'))){                               
                                this.responsePA = await this.editSectionPA('full',[],this.loader_section_pa);
                                if(this.responsePA.status === 'success'){ this.cont_action++;}
                                
                            
                            }                                                
                        } 

                        if( (institucion === 'GORE' || institucion === 'SEREMI SALUD' && this.cont_action === this.success_gore_salud) ||      
                            (institucion === 'SUBDERE' && this.cont_action === this.success_subdere) ||                     
                            (this.cedeus_admin === true || institucion === 'SUBSSR' && this.cont_action === this.success_count_admin_subssr)){
                                editresposeData = true;
                        }
                        
                        this.loader_submit = false;
                        if(editresposeData){                            
                            this.goComponent(this.back_component);                        }
                        else{
                            this.$toast.error('Error al actualizar registro')              
                            return false;
                        }
                                        
                }
                catch(error){                   
                    this.loader_submit = false;
                    this.$toast.error('Error al intentar actualizar registro');  
                    console.log(error)
                }

            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
               
               this.loader_submit = false;
               this.$toast.error(this.messageError)
            }
        },
        //IDENTIFICACION METHODS
        async loadIden(){
            this.loader_data = true;
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("identificacion/" + this.currentSSR +"/", header)
                    .then((response) => {                                                        
                            this.identificacion.codigo_ssr = response.data.codigo_ssr; 
                            this.identificacion.codigo_siapr =response.data.codigo_siapr;                            
                            this.identificacion.nombre_sistema = response.data.nombre_sistema; 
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
                            this.identificacion.geometria_ssr = response.data.geometria_ssr; 
                            this.geometria_ssr_old = response.data.geometria_ssr; 

                            this.loader_data = false;
                    })
                    .catch(error => {
                        console.log('error Identificacion')
                        this.loader_data = false;
                    })      
                }
        },
        evalSectionIden(institucion,section, opt){           
            var validationError = [];

            if(section === 'iden'){
                this.loader_section_iden = true;
                switch(institucion){               
                case 'GORE':
                    if(!this.file_geometria_iden){validationError.push('Geometría requerida');}                          
                    break;               
                case 'SUBSSR':
                    if(!this.identificacion.nombre_sistema){validationError.push('Nombre del sistema requerido');}                    
                    if(!this.identificacion.tipo_ssr){validationError.push('Tipo de solución requerida');}
                    if(!this.file_geometria_iden){validationError.push('Geometría requerida');}   
                    break;
                case 'SEREMI SALUD':
                    if(!this.identificacion.nombre_sistema){validationError.push('Nombre del sistema requerido');}                   
                    if(!this.identificacion.tipo_ssr){validationError.push('Tipo de solución requerida');} 
                    break;
                case 'SUBDERE':
                    if(!this.identificacion.nombre_sistema){validationError.push('Nombre del sistema requerido');}                   
                    if(!this.identificacion.tipo_ssr){validationError.push('Tipo de solución requerida');}  
                    break;
                default:
                    if(!this.identificacion.nombre_sistema){validationError.push('Nombre del sistema requerido');}                    
                    if(!this.identificacion.tipo_ssr){validationError.push('Tipo de solución requerida');}
                    if(!this.file_geometria_iden){validationError.push('Geometría requerida');} 
                    break;
             }  
            }
                     
            if(opt === 'i'){   
                this.saveSectionIden('iden',validationError);
            }
            else{ 
                this.editSectionIden('iden',validationError);                    
            }            
        }, 
        async saveSectionIden(section, v_errores){            
            var validationError = v_errores;
            this.messageError =  ""; 
           
            if(validationError.length === 0){                         
                const newSSR = await this.$axios.get('newSSR/'); 
                //  console.log(newSSR)
                 if(newSSR.status === 200){                    
                    this.identificacion.codigo_ssr =  newSSR.data['new_ssr'];  
                    let header = {
                            headers : {                    
                                'Authorization': this.$auth.strategy.token.get()             
                            }
                    }
                    this.identificacion.año_inicio = (this.identificacion.año_inicio === "")?null:this.identificacion.año_inicio;
                    this.identificacion.codigo_siapr = (this.identificacion.codigo_siapr === "")?null:this.identificacion.codigo_siapr;
                    // this.identificacion.nombre_sistema = (this.user.institucion === 'DGA')?this.derechos_agua.nombre_ssr:this.identificacion.nombre_sistema;

                    //Se guarda section "Identificacion"
                    let respIden = await this.$axios.post('identificacion/',this.identificacion, header);
                    if(respIden.status === 200 || respIden.status === 201){                        
                        let id_new_ssr = respIden.data.codigo_ssr; 
                        this.currentSSR = id_new_ssr;
                        // console.log(this.file_geometria_iden)                       
                        if(this.file_geometria_iden){    
                            // console.log('if(this.file_geometria_iden)')                                             
                            let api_req = '';
                            let filename_iden = (this.file_geometria_iden.name).toLowerCase();
                            if(filename_iden.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                            else if(filename_iden.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; } 
                            else if(filename_iden.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; }   

                            // console.log(api_req)
                            
                            let formData = new FormData();  
                            formData.append('id', id_new_ssr)  
                            formData.append('geometria_ssr', this.file_geometria_iden);  
                            formData.append('model', 'identificacion');  
                            
                            // console.log(formData)
                            
                            let respGeomIden = await this.$axios.post(api_req, formData, header)   
                            console.log(respGeomIden)
                            if(respGeomIden.data.status === 'success'){
                                if(section === 'iden'){
                                    this.loader_section_iden = false;
                                    this.responseData = true;
                                    this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO, CON LOS DATOS DE IDENTIFICACIÓN';  
                                }
                                else if(section === 'full'){                                                                    
                                    return { 'status': 'success', 'ssr': this.identificacion.codigo_ssr,'key': 'geom', 'message': 'La sección Principal ha sido ingresada exitosamente'};
                                }
                            }
                            else{
                                if(section === 'iden'){
                                    this.loader_section_iden = false;
                                    this.$toast.error('Ha ocurrido un error al guardar la geometría de la sección Identificación')
                                }
                                else if(section === 'full'){
                                    return { 'status': 'error', 'key': 'geom', 'message': 'Ha ocurrido un error al guardar la geometría de la sección Principal'};
                                }
                            } 
                        }  
                        else{
                            if(section === 'iden'){
                                this.loader_section_iden = false;
                                this.responseData = true;
                                this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO, CON LOS DATOS DE IDENTIFICACIÓN';   
                            }
                            else if(section === 'full'){
                                return { 'status': 'success', 'ssr': this.identificacion.codigo_ssr, 'key': 'data',  'message': 'La sección Principal ha sido ingresada exitosamente'};
                            }
                        } 
                    }
                    else{
                        if(section === 'iden'){
                            this.loader_section_iden = false;
                            this.$toast.error('Ha ocurrido un error al guardar sección Identificación')
                        }
                        else if(section === 'full'){
                            return { 'status': 'error', 'key': 'data', 'message': 'Ha ocurrido un error al guardar sección Principal'};
                        }
                    }
                 }
                 else{   
                    if(section === 'iden'){
                        this.loader_section_iden = false;
                        this.$toast.error('Error al momento de generar nuevo código SSR')
                    }
                    else if(section === 'full'){
                        return { 'status': 'error', 'key': 'get', 'message': 'Error al momento de generar nuevo código SSR'};
                    }
                }                

            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
                               
                if(section === 'iden'){
                    this.loader_section_iden = false;
                    this.$toast.error(this.messageError)
                }
                else if(section === 'full'){
                    return { 'status': 'error', 'key': 'validation', 'message': this.messageError};
                }
            } 
        },  
        async editSectionIden(section, v_errores){
            var validationError = [];
            this.messageError =  ""; 
            
            if(validationError.length === 0){    
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }  

               try{
                    if(this.identificacion.geometria_ssr === this.geometria_ssr_old){
                            delete this.identificacion['geometria_ssr']
                    }
                    let respIden = await this.$axios.put('identificacion/'+this.currentSSR+'/',this.identificacion, header)
                    if(respIden.status === 200 || respIden.status === 201){
                        if(this.file_geometria_iden){
                            let api_req = '';
                            let filename_iden = (this.file_geometria_iden.name).toLowerCase();
                            if(filename_iden.indexOf('.kml') !== -1){ api_req = 'saveGeomKML/'; }
                            else if(filename_iden.indexOf('.gpx') !== -1){ api_req = 'saveGeomGPX/'; } 
                            else if(filename_iden.indexOf('.zip') !== -1){ api_req = 'saveGeomZIP/'; } 
                            
                            let formData = new FormData();  
                            formData.append('id', this.currentSSR)  
                            formData.append('geometria_ssr', this.file_geometria_iden);  
                            formData.append('model', 'identificacion');

                            let respGeomIden = await this.$axios.post(api_req, formData, header)   
                            if(respGeomIden.data.status === 'success'){
                                if(section === 'iden'){
                                    this.loader_section_iden = false;
                                    this.goComponent(this.back_component);    
                                }
                                else if(section === 'full'){                                                                    
                                    return { 'status': 'success', 'ssr': this.identificacion.codigo_ssr,'key': 'geom', 'message': 'La sección Identificación ha sido actualizada exitosamente'};
                                }
                            }
                            else{
                                if(section === 'iden'){
                                    this.loader_section_iden = false;
                                    this.$toast.error('Ha ocurrido un error al actualizar la geometría de la sección Identificación')
                                }
                                else if(section === 'full'){
                                    return { 'status': 'error', 'key': 'geom', 'message': 'Ha ocurrido un error al actualizar la geometría de la sección Principal'};
                                }
                            }  
                        }
                        else{                            
                            if(section === 'iden'){
                                this.loader_section_iden = false;
                                this.goComponent(this.back_component);
                            }
                            else if(section === 'full'){
                                return { 'status': 'success', 'ssr': this.identificacion.codigo_ssr, 'key': 'data',  'message': 'La sección Principal ha sido actualizada exitosamente'};
                            }
                        }
                    }
                }
                catch(error){                    
                     if(section === 'iden'){
                        this.loader_section_iden = false;                                  
                        this.$toast.error('Ha ocurrido un error al actualizar sección Principal')
                    }
                    else if(section === 'full'){
                        return { 'status': 'error', 'key': 'get', 'message': 'Ha ocurrido un error al actualizar sección Principal'};
                    }
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }                               
                if(section === 'iden'){
                    this.loader_section_iden = false;
                    this.$toast.error(this.messageError)
                }
                else if(section === 'full'){
                    return { 'status': 'error', 'key': 'validation', 'message': this.messageError};
                }
            } 
        }, 
        //ADMINISTRACION METHODS
        async loadAdm(){
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if(this.$auth.loggedIn !== null) {
                this.id_adm = null;
                await this.$axios.get("administracion/?ssr=" + this.currentSSR, header)
                .then((response) => {                              
                        var resp_adm = response.data[0];  
                        this.id_adm = resp_adm.id;                       
                        this.administracion.codigo_id_ssr_admin = resp_adm.codigo_id_ssr_admin;
                        this.administracion.situacion_administracion = resp_adm.situacion_administracion;                           
                        this.administracion.tipo_operador = resp_adm.tipo_operador;
                        this.administracion.tipo_fondo_financiamiento = resp_adm.tipo_fondo_financiamiento; 
                        this.administracion.nombre_contacto = resp_adm.nombre_contacto; 
                        this.administracion.mail = resp_adm.mail;                            
                        this.administracion.cargo_contacto = resp_adm.cargo_contacto; 
                        this.administracion.telefono_contacto = resp_adm.telefono_contacto;  
                        this.administracion.entidades_financiadoras = resp_adm.entidades_financiadoras;  
                })
                .catch(error => {
                    console.log('error Administracion')
                })     
            }
        },
        async evalSectionAdm(institucion,section, opt){  
            var validationError = [];

            if(section === 'adm'){
                this.loader_section_adm = true;
                switch(institucion){  
                    case 'SUBSSR':                                 
                    case 'SUBDERE':              
                    default:
                        if(!this.administracion.tipo_operador){validationError.push('Tipo de operador requerido');}
                        break;
                } 
            }
                   
            if(opt === 'i'){                
                var id_new_ssr;       
                if(section === 'adm' && validationError.length === 0){
                    var iden_response = await this.saveSectionIden('full', []);

                    if(iden_response.status === 'success'){
                        id_new_ssr = iden_response.ssr;
                    } 
                    else{
                        this.$toast.error('Ha ocurrido un error al guardar sección principal')
                        this.loader_section_adm = false;
                        return false;
                    }  
                }          
                this.saveSectionAdm(id_new_ssr,section,validationError);
            }
            else{                         
                this.editSectionAdm(section,validationError);                    
            }            
        }, 
        async saveSectionAdm(id_new_ssr=null, section, v_errores){                  
            var validationError = v_errores;           
            this.administracion.codigo_id_ssr_admin = id_new_ssr;
            this.messageError =  ""; 
                       
            if(validationError.length === 0){                  
                const respPaAdm_ids = await this.$axios.get('newIDS/?ssr='+id_new_ssr);   
                var adm_id = respPaAdm_ids.data.adm_id;
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }  
                
                let respAdm = await this.$axios.put('administracion/'+adm_id+'/',this.administracion, header)
                if(respAdm.status === 200 || respAdm.status === 201){
                    if(section === 'adm'){
                        this.loader_section_adm = false;
                        this.responseData = true;
                        this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO, CON LOS DATOS DE ADMINISTRACIÓN';
                    }
                    else if(section === 'full'){
                        return { 'status': 'success', 'key': 'data', 'message': 'La sección Administración ha sido ingresada exitosamente'};
                    }
                }
                else{
                    if(section === 'adm'){
                        this.loader_section_adm = false;
                        this.$toast.error('Ha ocurrido un error al guardar sección Administración')
                    }
                    else if(section === 'full'){
                        return { 'status': 'error', 'key': 'data', 'message': 'Ha ocurrido un error al guardar sección Administración'};
                    }
                }
            }
            else{
                
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
                               
                if(section === 'adm'){                   
                    this.loader_section_adm = false;
                    this.$toast.error(this.messageError)
                }
                else if(section === 'full'){
                    return { 'status': 'error', 'key': 'validation', 'message': this.messageError};
                }
            } 
        },
        async editSectionAdm(section, v_errores){            
            var validationError = [];
            this.messageError =  ""; 
    
            if(validationError.length === 0){    
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }      
               try{
                    if(this.$store.state.component.status_data.adm > 0){  

                        let respAdm = await this.$axios.put('administracion/'+this.id_adm+'/',this.administracion, header)
                       
                        if(respAdm.status === 200 || respAdm.status === 201){
                            if(section === 'adm'){
                                this.loader_section_adm = false;
                                this.goComponent(this.back_component);
                            }
                            else if(section === 'full'){
                                return { 'status': 'success', 'key': 'data', 'message': 'La sección Administración ha sido actualizada exitosamente'};
                            }
                        }
                        else{
                            if(section === 'adm'){
                                this.loader_section_adm = false;                                  
                                this.$toast.error('Ha ocurrido un error al actualizar sección Administración')
                            }
                            else if(section === 'full'){
                                return { 'status': 'error', 'key': 'data', 'message': 'Ha ocurrido un error al actualizar sección Administración'};
                            }
                        }                    
                    }                    
                }
                catch(error){
                    if(section === 'adm'){
                        this.loader_section_adm = false;                                  
                    this.$toast.error('Ha ocurrido un error al actualizar sección Administración')
                    }
                    else if(section === 'full'){
                        return { 'status': 'error', 'key': 'bd', 'message': 'Ha ocurrido un error al actualizar sección Administración'};
                    }
                    
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }

                if(section === 'adm'){
                    this.loader_section_adm = false;
                    this.$toast.error(this.messageError)
                }
                else if(section === 'full'){
                    return { 'status': 'error', 'key': 'validation', 'message': this.messageError};
                }
                
            } 
        }, 

        //POBLACION ATENDIDA METHODS
        async loadPA(){
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
            if(this.$auth.loggedIn !== null) {
                this.id_pa = null;
                await this.$axios.get("pobatendida/?ssr=" + this.currentSSR, header)
                .then((response) => { 
                    var resp_pa = response.data[0];                 
                    this.id_pa = resp_pa.id;
                    this.poblacion_atendida.codigo_id_ssr_pob_atendida = resp_pa.codigo_id_ssr_pob_atendida;
                    this.poblacion_atendida.numero_arranques = resp_pa.numero_arranques; 
                    this.poblacion_atendida.numero_habitantes_abastecidos = resp_pa.numero_habitantes_abastecidos; 
                    this.poblacion_atendida.cantidad_centros_educacion_beneficiarios = resp_pa.cantidad_centros_educacion_beneficiarios; 
                    this.poblacion_atendida.cantidad_centros_salud_beneficiarios = resp_pa.cantidad_centros_salud_beneficiarios; 
                    this.poblacion_atendida.cantidad_equipamientos_bomberos_beneficiarios = resp_pa.cantidad_equipamientos_bomberos_beneficiarios; 
                    this.poblacion_atendida.cantidad_equipamientos_carabineros_beneficiarios = resp_pa.cantidad_equipamientos_carabineros_beneficiarios; 
                    this.poblacion_atendida.cantidad_equipamientos_comunitarios_beneficiarios = resp_pa.cantidad_equipamientos_comunitarios_beneficiarios;
                })
                .catch(error => {
                    console.log('error Población Atendida')
                })     
            }
        },
        async evalSectionPA(institucion,section, opt){            
            var validationError = [];

            if(section === 'pa'){
                this.loader_section_pa = true;
                 switch(institucion){  
                    case 'SUBSSR':  
                    default:
                        if(!this.poblacion_atendida.numero_arranques){validationError.push('Número de arranques requerido');}
                        break;
                }  
            }                        
            if(opt === 'i'){  
                var id_new_ssr;  
                if(section === 'pa' && validationError.length === 0){
                    var iden_response = await this.saveSectionIden('full', []);

                    if(iden_response.status === 'success'){
                        id_new_ssr = iden_response.ssr;
                    } 
                    else{
                        this.$toast.error('Ha ocurrido un error al guardar sección principal')
                        this.loader_section_pa = false;
                        return false;
                    }  
                } 
                this.saveSectionPA(id_new_ssr,section,validationError);
            }
            else{                    
                this.editSectionPA(section,validationError);                    
            }            
        }, 
        async saveSectionPA(id_new_ssr=null, section, v_errores){
            var validationError = v_errores;
            this.poblacion_atendida.codigo_id_ssr_pob_atendida = id_new_ssr;
            this.messageError =  ""; 
           
            if(validationError.length === 0){                  
                const respPaAdm_ids = await this.$axios.get('newIDS/?ssr='+id_new_ssr);   
                var pa_id = respPaAdm_ids.data.pa_id;

                if(this.poblacion_atendida.numero_arranques){
                    this.poblacion_atendida.numero_habitantes_abastecidos = parseInt(parseFloat(this.poblacion_atendida.numero_arranques) * 3.1)
                }

                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                } 
                
                let respPA = await this.$axios.put('pobatendida/'+pa_id+'/',this.poblacion_atendida, header)  
                if(respPA.status === 200 || respPA.status === 201){
                    if(section === 'pa'){
                        this.loader_section_pa = false;
                        this.responseData = true;
                        this.responseDataMessage = 'EL REGISTRO DE SSR FUE CREADO CON ÉXITO, CON LOS DATOS DE POBLACIÓN ATENDIDA';
                    }
                    else if(section === 'full'){
                        return { 'status': 'success', 'key': 'data', 'message': 'La sección Población Atendida ha sido ingresada exitosamente'};
                    }
                }
                else{
                    if(section === 'pa'){
                        this.loader_section_pa = false;
                        this.$toast.error('Ha ocurrido un error al guardar sección Población Atendida')
                    }
                    else if(section === 'full'){
                        return { 'status': 'error', 'key': 'validation', 'message': 'Ha ocurrido un error al guardar sección Población Atendida'};
                    }
                }
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
                               
                if(section === 'pa'){
                    this.loader_section_pa = false;
                    this.$toast.error(this.messageError)
                }
                else if(section === 'full'){
                    return { 'status': 'error', 'key': 'validation', 'message': this.messageError};
                }
            } 
        },
        async editSectionPA(section, v_errores){
            var validationError = [];
            this.messageError =  ""; 
           
            if(validationError.length === 0){    
                let header = {
                        headers : {                    
                            'Authorization': this.$auth.strategy.token.get()             
                        }
                }      
               try{
                    if(this.$store.state.component.status_data.pa > 0){  
                        if(this.poblacion_atendida.numero_arranques){
                            this.poblacion_atendida.numero_habitantes_abastecidos = parseInt(parseFloat(this.poblacion_atendida.numero_arranques) * 3.1)
                        }                    
                        let respPA = await this.$axios.put('pobatendida/'+this.id_pa+'/',this.poblacion_atendida, header)

                        if(respPA.status === 200 || respPA.status === 201){
                            if(section === 'pa'){
                                this.loader_section_pa = false;
                                this.goComponent(this.back_component);

                            }
                            else if(section === 'full'){
                                return { 'status': 'success', 'key': 'data', 'message': 'La sección Población Atendida ha sido actualizada exitosamente'};
                            }
                        }
                        else{
                            if(section === 'pa'){
                                this.loader_section_pa = false;                                  
                                this.$toast.error('Ha ocurrido un error al actualizar sección Población Atendida')
                            }
                            else if(section === 'full'){
                                return { 'status': 'error', 'key': 'data', 'message': 'Ha ocurrido un error al actualizar sección Población atendida'};
                            }
                        }                       
                    }
                }
                catch(error){
                    if(section === 'pa'){
                        this.loader_section_pa = false;                                  
                    this.$toast.error('Ha ocurrido un error al actualizar sección Población Atendida')
                    }
                    else if(section === 'full'){
                        return { 'status': 'error', 'key': 'bd', 'message': 'Ha ocurrido un error al actualizar sección Población Atendida'};
                    }
                    
                }   
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
               
                if(section === 'pa'){
                    this.loader_section_pa = false;
                    this.$toast.error(this.messageError)
                }
                else if(section === 'full'){
                    return { 'status': 'error', 'key': 'validation', 'message': this.messageError};
                }
            } 
        }      
    },   
    watch: {
        identificacion: {
            deep: true,
            handler() {
                this.validarFormulario(this.user.institucion, 'identificacion');
            }
        }, 
        administracion: {
            deep: true,
            handler() {
                this.validarFormulario(this.user.institucion, 'administracion');
            }
        },
        poblacion_atendida: {
            deep: true,
            handler() {
                this.validarFormulario(this.user.institucion, 'poblacion_atendida');
            }
        },
        responseData: function(val){
            if(val === true){   
                if(this.user && this.user.institucion !== 'SEREMI SALUD'){
                    this.breadcrumbs_items[2].text = 'Registro creado';
                }
                else if(this.user && this.user.institucion === 'SEREMI SALUD'){
                    this.breadcrumbs_items[1].disabled = false;
                    this.breadcrumbs_items.push({ text: 'Registro creado', component: '', disabled: true }                       
                    )
                }      
                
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

.theme--light, .theme--dark,.v-expansion-panels .v-expansion-panel {
	background-color: $lightGrey!important;
}

.v-expansion-panel-header {	
	margin-bottom: 1rem;
	text-align: left;
    padding-left: 0rem!important;
    padding-right: 0rem!important;
	padding-bottom: 0rem !important;
}

.v-expansion-panel-header > :not(.v-expansion-panel-header__icon) {
	font-family: 'Libre Franklin';
    font-style: normal;
    font-weight: 600;
    font-size: 1rem;
    line-height: 22px;   
    letter-spacing: 1px;
    text-transform: uppercase;
    color: #000000;
}

.theme--light.v-text-field--outlined:not(.v-input--is-focused):not(.v-input--has-state) > .v-input__control > .v-input__slot fieldset,
.theme--dark.v-input input, .theme--dark.v-input textarea  {
	color: rgba(0, 0, 0, 0.87)!important;
}

.v-text-field--outlined fieldset, .v-input .v-label {	
	border-color: rgba(0, 0, 0, 0.6)!important;	
}

.v-expansion-panel-content {
	margin-top: 2rem;
}
.theme--dark.v-label, .theme--dark.v-select .v-select__selections {
  color: rgba(0, 0, 0, 0.6)!important;
}
.v-icon .notranslate .mdi .mdi-menu-down .theme--dark .primary--text{
    color: rgba(0, 0, 0, 0.6)!important;
}

.v-list-item__content {
	color: black !important;
}
.v-input--selection-controls {
	margin-top: 8px!important;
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
.v-expansion-panel-header[data-v-0fc64ebe] {
	margin-bottom: 0.5rem!important;	
}
.geom-icon-delete{
     background-color: transparent!important;
}

.section-insert-btn{
    border: 1px solid $skyBlue;
    background: linear-gradient(0deg, $skyBlue, $skyBlue),
    linear-gradient(0deg, $lightGrey, $lightGrey);
    text-transform: uppercase;
    color: white;
}

.section-update-btn{
    border: 1px solid $skyBlue;
    background: linear-gradient(0deg, $skyBlue, $skyBlue),
    linear-gradient(0deg, $lightGrey, $lightGrey);
    text-transform: uppercase;
    color: white;
}

.insert-btn{
  border: 1px solid $darkGreen;
  background: linear-gradient(0deg, $darkGreen, $darkGreen),linear-gradient(0deg, $lightGrey, $lightGrey);
  color: white!important;
  text-transform: uppercase;
}

.fade-enter-active, .fade-leave-active{ 
  transition: opacity .5s;
}
.fade-enter, .fade-leave-to,  .fade-leave-active{
  opacity: 0;
}



.label-fix-xs::v-deep .v-label--active{
   transform: translateX(-22%) translateY(-24px) scale(0.75);
}

.label-fix-sm::v-deep .v-label--active{
    transform: translateX(-20%) translateY(-24px) scale(0.75);
}

.label-fix-md::v-deep .v-label--active{
    transform: translateX(-17%) translateY(-24px) scale(0.75);
}

.label-fix-md2::v-deep .v-label--active{
    transform: translateX(-15.5%) translateY(-24px) scale(0.75);
}

.label-fix-lg::v-deep .v-label--active{
    transform: translateX(-14.5%) translateY(-24px) scale(0.75);
}

.label-fix-xl::v-deep .v-label--active{
    transform: translateX(-12%) translateY(-24px) scale(0.75);
}

</style>