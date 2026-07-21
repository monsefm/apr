<template>   
    <div>
        <v-container fluid>
            <v-row class="content-1">                
                <v-col cols=12 md="6">
                    <v-container align="left" class="context-box1" fluid style="padding-bottom: 0rem!important;">
                        <div class="context-box1-icon">
                             <LogoIcon /> 
                        </div>
                        <div class="context-box1-info">             
                            <h2 class="content-title">Registros activos</h2> 
                            <p style="margin-bottom: 0.5rem;" class="subtitle-2 user-subtitle">USUARIO: <span class="user-subtitle-detail">{{accountUser.username}} [{{accountUser.profile}}]</span></p> 
                            <p class="subtitle-2 number-subtitle">{{total_registros}}<span> registros encontrados</span></p> 
                            <!-- <p class="subtitle-2 user-subtitle">USUARIO: <span class="user-subtitle-detail">{{accountUser.username}} [{{accountUser.profile}}]</span></p>  -->
                        </div>      
                    </v-container>
                </v-col>
                <v-col cols=12 md=6>
                    <v-container align="right" class="context-box1" fluid> 
                        <div class="breadcrumbs-div">
                            <v-breadcrumbs :items="breadcrumbs_items" class="breadcrumbs">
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
                         <div class="context-box1-info context-box1-info2">  
                            <v-text-field label="Buscar" v-model="searchTerm" class="context-box1-input" @input="convertUpper()" >
                                <v-icon slot="prepend" color="green" >mdi-magnify</v-icon>                                                             
                            </v-text-field>                          
                        </div> 
                    </v-container>                   
                </v-col>                 
                <v-col cols=12 class="col-nospace">
                    <template>                                              
                            <v-tabs   
                                class="datos-list-tabs"                                                    
                                v-model="tab"                            
                                background-color="#D5D5D5"  
                                slider-color="#0B183A" 
                                center-active   
                                centered
                                grow                   
                            >                                   
                            <v-tab class="tab-1" href="#tab-1">SSR EN FUNCIONAMIENTO</v-tab>
                            <v-tab class="tab-2" href="#tab-2">NUEVA INSTALACIÓN</v-tab> 
                            </v-tabs>                        
                    </template>
                </v-col>               
            </v-row>                   
            <v-row data-aos="fade-right" data-aos-duration="1000">
                <v-col cols=12 style="background: #F5F5F5!important;">
                    <v-container align="center" class="context-box2" fluid>
                        <v-tabs-items v-model="tab">
                            <v-tab-item key=1 value="tab-1">
                                <v-row v-if="loading === true" style="margin-top: 1rem;">
                                    <v-col sm="12" md="6" v-for="index in 10" :key="index">
                                        <v-skeleton-loader                                           
                                            type="card"                                            
                                        ></v-skeleton-loader> 
                                    </v-col>     
                                </v-row>
                                <v-row v-else style="margin-top: 1rem;"> 
                                    <v-col sm="12" md="6" v-for="card in paginatedCardsIden" :key="card.id">                                          
                                        <v-card  :key="card.id" class="datos-list-card fill-height">
                                            <v-card-title>
                                                <h5 class="datos-list-card-title">{{(card.nombre_sistema)?card.nombre_sistema:'SIN NOMBRE'}}</h5>
                                            </v-card-title>
                                            <v-card-subtitle class="datos-list-card-subtitle">
                                                <p>Código SSR: {{card.codigo_ssr}}</p>
                                                <p>Localidad: {{(card.localizacion)?card.localizacion:'-- o --'}}</p>
                                                <p>Tipo: {{(card.tipo_ssr)?card.tipo_ssr:'-- o --'}} | Rut: {{(card.rut)?card.rut:'-- o --'}}</p>
                                            </v-card-subtitle>                                         
                                            <v-card-text class="datos-list-card-text">
                                                <p class="text-justify"><span class="datos-list-card-tbold">Administración:</span> {{(card.admin_situacion)?card.admin_situacion:'-- o --'}}; {{(card.admin_tipo_operador)?card.admin_tipo_operador:'-- o --'}}; {{(card.admin_financiacion)?card.admin_financiacion:'-- o --'}}</p>
                                                <p class="text-justify"><span class="datos-list-card-tbold">Población atendida:</span> {{(card.pa_n_arranques)?card.pa_n_arranques+' arranque(s)':'-- o --'}}; {{(card.pa_n_beneficiarios)?card.pa_n_beneficiarios+' beneficiario(s)':'-- o --'}}</p>
                                            </v-card-text>
                                            <v-card-actions>                                                 
                                                    <v-btn  class="ver-btn"  color="#2FAFAF" @click="showInfo(card.codigo_ssr,null,card.nombre_sistema,'i')">VER MAS</v-btn>  
                                                    <v-btn v-if="cedeus_admin===true || user" class="edit-btn" type="outlined" color="link" @click="getReport(card)" :loading="card.isLoading">Descargar Reporte</v-btn>                                                  
                                            </v-card-actions>
                                        </v-card>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols=12>
                                        <v-pagination
                                            v-model="currentPageIden"
                                            :total-visible="5"
                                            :length="totalPagesIden"
                                            class="dato-list-pag-active"                                    
                                            @input="changePage"
                                        ></v-pagination>
                                    </v-col>
                                </v-row>
                            </v-tab-item>
                            <v-tab-item key=2 value="tab-2">
                                <v-row v-if="loading === true" style="margin-top: 1rem;">
                                    <v-col sm="12" md="6" v-for="index in 10" :key="index">
                                        <v-skeleton-loader                                           
                                            type="card"                                            
                                        ></v-skeleton-loader> 
                                    </v-col>     
                                </v-row>
                                <v-row v-else style="margin-top: 1rem;"> 
                                    <v-col sm="12" md="6" v-for="card in paginatedCardsProy" :key="card.index">                                          
                                        <v-card  :key="card.index" class="datos-list-card fill-height">
                                            <v-card-title>
                                                <h5 class="datos-list-card-title">{{(card.nombre_sistema)?card.nombre_sistema:'SIN NOMBRE'}}</h5>
                                            </v-card-title>
                                            <v-card-subtitle class="datos-list-card-subtitle">    
                                                <p>Código SSR: {{card.codigo_ssr}}</p>
                                                <p>Etapa diseño: {{(card.etapa_diseño)}}</p>          
                                                <p>Etapa ejecución: {{(card.etapa_ejecucion)?card.etapa_ejecucion:'-- o --'}}</p>                                           
                                                <p>Fuente financimiento: {{(card.fuente_financiacion)?card.fuente_financiacion:'-- o --'}} | Monto: ${{card.monto}} | Año inversión: {{(card.año_inversion)?card.año_inversion:'-- o --'}}</p>
                                                <p>Población atendida: {{(card.n_arranques)?card.n_arranques+' arranque(s)':'-- o --'}}; {{(card.n_beneficiarios)?card.n_beneficiarios+' beneficiario(s)':'-- o --'}}</p>
                                            </v-card-subtitle>                                         
                                            <v-card-text class="datos-list-card-text">
                                                <p class="text-justify"><span class="datos-list-card-tbold">Detalle:</span> {{(card.detalle)?card.detalle:'-- o --'}}</p>
                                            </v-card-text>
                                            <v-card-actions>                                                 
                                                    <v-btn  class="ver-btn"  color="#2FAFAF" @click="showInfo(card.codigo_ssr,card.id,card.nombre_sistema,'p')">VER MAS</v-btn>
                                                    <!-- <v-btn  v-if="cedeus_admin===true"  class="edit-btn" type="outlined" color="link" @click="getReport(card)" :loading="card.isLoading">Descargar Reporte</v-btn> -->
                                            </v-card-actions>
                                        </v-card>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols=12>
                                        <v-pagination
                                            v-model="currentPageProy"
                                            :total-visible="5"
                                            :length="totalPagesProy"
                                            class="dato-list-pag-active"                                    
                                            @input="changePageP"
                                        ></v-pagination>
                                    </v-col>
                                </v-row>
                            </v-tab-item>
                        </v-tabs-items>
                    </v-container>
                </v-col>
            </v-row>    
        </v-container>  
        <v-container fluid style="display:none;">
            <div id="content_report">
                <SSRReport ref="comp_report" :currentSSR="currentSSR" :currentProyect="currentProyect" :nombreSSR="nombreSSR" />
            </div>  
        </v-container>    
    </div>
</template>


<script>
import html2pdf from 'html2pdf.js';
import LogoIcon from "@/assets/icons/logo_icon"
import SSRReport from "@/components/datos/report_content"

export default {
  components: {LogoIcon, SSRReport},
   data() {
        return {
            user: null,
            accountUser:{
                username: '',
                profile: '' 
            },  
            currentSSR: null,
            currentProyect: null,
            nombreSSR: null,
            total_registros: 0, 
            searchTerm: '',
            tab: (this.$store.state.component.id_proyect && this.$store.state.component.ssr_code)?'tab-2':'tab-1',
            cardsIden: [],
            currentPageIden: 1,
            cardsPerPageIden: 10, // Número de tarjetas por página       
            cardsProy: [],
            currentPageProy: 1,
            cardsPerPageProy: 10, // Número de tarjetas por página              
            loading: true,           
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Registros activos', component: 'ListadoDatos', disabled: true } 
            ],
            cedeus_admin: false,      
        };
    },
    mounted(){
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

        this.getStatus();
        this.getRegistros();
    },
    computed: {
        filteredCardIdens(){            
            if(!this.searchTerm){return this.cardsIden};
            const searchTermUpperCase = this.searchTerm.toUpperCase(); 
            this.currentPageIden = 1;
            return this.cardsIden.filter(iden => {             
                return (
                        (iden.nombre_sistema && iden.nombre_sistema.toUpperCase().includes(searchTermUpperCase)) || 
                        (iden.localizacion && iden.localizacion.toUpperCase().includes(searchTermUpperCase)) ||   
                        (iden.admin_tipo_operador && iden.admin_tipo_operador.toUpperCase().includes(searchTermUpperCase)) ||                 
                        iden.codigo_ssr.toUpperCase().includes(searchTermUpperCase)                        
                );
            });
        },  
        filteredCardProys(){            
            if(!this.searchTerm){return this.cardsProy};
            const searchTermUpperCase = this.searchTerm.toUpperCase(); 
            this.currentPageProy = 1;
            return this.cardsProy.filter(proy => {             
                return (
                        (proy.nombre_sistema && proy.nombre_sistema.toUpperCase().includes(searchTermUpperCase)) || 
                        proy.codigo_ssr.toUpperCase().includes(searchTermUpperCase) ||
                        (proy.etapa && proy.etapa.toUpperCase().includes(searchTermUpperCase)) ||   
                        (proy.fuente_financiacion && proy.fuente_financiacion.toUpperCase().includes(searchTermUpperCase))                 
                                              
                );
            });
        },       
        paginatedCardsIden() {
            const startIndex = (this.currentPageIden - 1) * this.cardsPerPageIden;
            const endIndex = startIndex + this.cardsPerPageIden;
            return this.filteredCardIdens.slice(startIndex, endIndex);
        },
        totalPagesIden() {
            return Math.ceil(this.filteredCardIdens.length / this.cardsPerPageIden);
        },
        paginatedCardsProy() {
            const startIndex = (this.currentPageProy - 1) * this.cardsPerPageProy;
            const endIndex = startIndex + this.cardsPerPageProy;
            return this.filteredCardProys.slice(startIndex, endIndex);
        },
        totalPagesProy() {
            return Math.ceil(this.filteredCardProys.length / this.cardsPerPageProy);
        },       
    },
    methods:{
        async getStatus(){
            const statusReg = await this.$axios.get('statusRegs/');
            this.total_registros = statusReg.data['cant_total']; //SSR en identificacion y proyectos
        },
        async getRegistros(){
            this.loading = true;           
            await this.$axios.get('listRegs/')
            .then(response => {
                response.data['detalle_iden'].forEach((element, index) => {
                    
                    this.cardsIden.push({
                        id: 'i'+index,
                        nombre_sistema: element.nombre_sistema,
                        codigo_ssr: element.codigo_ssr,
                        tipo_ssr: element.tipo_ssr,
                        rut: element.rut,
                        admin_situacion: (element.administracion)?element.administracion.situacion:null,
                        admin_tipo_operador: (element.administracion)?element.administracion.tipo_operador:null,
                        admin_financiacion: (element.administracion)?element.administracion.tipo_fondo_financiamiento:null,                        
                        pa_n_arranques: (element.pob_atendida)?element.pob_atendida.n_arranques:null,
                        pa_n_beneficiarios: (element.pob_atendida)?element.pob_atendida.n_beneficiarios:null,                       
                        proy: element.proy,
                        localizacion: element.localizacion.localidad,
                        isLoading: false                        

                    })
                }); 
                response.data['detalle_proy'].forEach((element, index) => {
                    this.cardsProy.push({
                        index: 'p'+index,     
                        id: element.id,  
                        nombre_sistema: element.nombre_sistema,                 
                        codigo_ssr: element.codigo_id_ssr_proyectada,
                        etapa_diseño: element.etapa_diseño,
                        etapa_ejecucion: element.etapa_ejecucion,
                        fuente_financiacion : element.fuente_financiacion,
                        monto: element.monto,
                        año_inversion: element.año_inversion,
                        n_arranques : element.numero_arranques,
                        n_beneficiarios : element.numero_beneficiarios,
                        detalle: element.detalle,
                        isLoading: false    

                    })
                });            
            })
            .finally(()=>{
                this.loading = false;
            })  
        },
        changePage(page) {
            this.currentPageIden = page;
        },
        changePageP(page) {
            this.currentPageProy = page;
        },
        convertUpper(){              
                this.searchTerm = this.searchTerm
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')
                    .toUpperCase();  
            
        },
        editProyect(id_proy, code_ssr){        
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null); 
            this.$store.commit("component/putIDProyect", id_proy); 
            this.$store.commit("component/putSSRcode", code_ssr); 

            this.$store.commit("component/changeComponent", 'Proyecto');     
            this.$emit('current-component', 'Proyecto') 
        },
        editSSRFuncionando(code_ssr){
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null);             

            this.$store.commit("component/putSSRcode", code_ssr); 
            this.$store.commit("component/changeComponent", 'Dato');     
            this.$emit('current-component', 'Dato') 
        },
        showInfo(ssr,id_proy,ssr_name, opt){            
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null); 
            this.$store.commit("component/putStatusData", null); 
            this.$store.commit("component/putSSRoption", null); 
            this.$store.commit("component/putSSRName", null); 

            this.$store.commit("component/putSSRcode", ssr); 
            this.$store.commit("component/putSSRoption", opt); 
            this.$store.commit("component/putSSRName", ssr_name); 
            if(opt === 'p'){
                this.$store.commit("component/putIDProyect", id_proy);                 
            }

            this.$store.commit("component/changeComponent", 'OptVer');     
            this.$emit('current-component', 'OptVer') 
        },
         goComponent(val){
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
        },
        async getReport(card_datos){
            console.log('getReport')
            card_datos.isLoading = true;           
            this.currentSSR = card_datos.codigo_ssr;
            this.currentProyect = (/^\d+$/.test(card_datos.id))?card_datos.id:null;
            this.nombreSSR = card_datos.nombre_sistema;
            
            await this.$refs.comp_report.loadIden(this.currentSSR);
            await this.$refs.comp_report.loadLoc(this.currentSSR);
            await this.$refs.comp_report.loadAdm(this.currentSSR);
            await this.$refs.comp_report.loadPA(this.currentSSR);
            
            await this.$refs.comp_report.loadDA(this.currentSSR);
            await this.$refs.comp_report.loadCap(this.currentSSR);
            await this.$refs.comp_report.loadAlm(this.currentSSR);
            await this.$refs.comp_report.loadRed(this.currentSSR);
            await this.$refs.comp_report.loadPta(this.currentSSR);

            var id_content = document.getElementById('content_report');

            //Datos de tamaño de hoja en pulgada y tamaño de imagen de footer
            const letterWidth = 8.5;
            const letterHeight = 11;
            const imgHeight = 0.5; // Altura de la imagen en pulgadas
            const imgWidth = 5.2;

            const marginG = 0.58
            const marginB = imgHeight + (imgHeight*0.55);

            var opt = {
                margin:       [marginG, marginG, marginB, marginG],
                filename:     `Reporte ${card_datos.codigo_ssr}.pdf`,
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 3 },
                jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' },
                pageBreak: { 
                        avoid: '<td>', 
                        mode: 'css'
                }                
            };          

            try{
                console.log('transformar a pdf');
                const worker = html2pdf().from(id_content).set(opt);
                worker.toPdf().get('pdf').then(function (pdf) {
                    const totalPages = pdf.internal.getNumberOfPages();
                    
                    // La URL de tu imagen o base64 encoded string
                    // const footerImg  = 'https://s3-alpha-sig.figma.com/img/d5f5/355c/d1c49ebe03d0fd7d8b8e809661d7156c?Expires=1712534400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=lEx2LvVMOwBNc8POPm6sTt6yxQxLTAbkh-GVKL4lXJyLnCVNEQFNj3RHeneb1jfzwtR6GEhwll3w~~GAOAYWrTXFRRLG-Zfu8SiyK7T69IJEUY3GP7ek86189NtCQobkXf8o1OFFiAlDHFdxrbsNQQA~NDsPLfK0FaLOzJbqlIE6UBHl76UqsWk3~n13bYK2h9wwkbFy9vIfglTZ9YfukEezI8NY3Php0PAUPvIcz6BVrTRoq8O2Gls3usKWjWesGBvsuSvsdfSUEUedk33mPVvG90joKozfPBVUfwSE7qJcBxWEyw~SVkm4yStzuN4HhiEH4nrpGwV~xfEnxm5Svw__';
                    const footerImg = require('~/static/footer/footer.jpeg');
                    // console.log('totalPages: '+totalPages)
                    for (let i = 1; i <= totalPages; i++) {
                        pdf.setPage(i); 

                        if(totalPages > 1){
                        
                            pdf.setFont('Libre Franklin');
                            pdf.setFontSize(9); 
                            pdf.setTextColor(0, 0, 0); 
                            
                            // Agregar número de página sobre footer
                            const pageNumber = `${i} / ${totalPages}`;
                            const pageSize = pdf.internal.pageSize;
                            const textWidth = pdf.getStringUnitWidth(pageNumber) * pdf.internal.getFontSize() / pdf.internal.scaleFactor;
                            const x = pageSize.width - textWidth - 1;
                            const y = pageSize.height - 0.5; 
                        
                        
                            pdf.text(pageNumber,((letterWidth - textWidth)/2), 10.3);
                        }
                        

                        const yPosition = letterHeight - (imgHeight + imgHeight/3 ); // Posición vertical en la parte inferior
                        const xPosition = (letterWidth - imgWidth) / 2
                        
                        pdf.addImage(footerImg, 'JPEG', xPosition, yPosition, imgWidth, imgHeight);
                    }
                }).save().then(() => {
                    card_datos.isLoading = false;
                });    
            }           
            catch(error){
                card_datos.isLoading = false;  
                this.$toast.error('Error al intentar generar el PDF');     
                console.log(error);             
                 
            }
            
            
        }   
    }
}


</script>
<style lang="scss">

.theme--light.v-tabs-items {
	background-color: $lightGrey!important;
}

.fill-height {
  height: 100%;
}

.datos-list-card .v-card__title{
	background: none !important;
}

.datos-list-card-title{
    font-family: 'Libre Franklin';
    font-size: 18px;
    font-weight: 600;
    line-height: 30px;
    letter-spacing: 1px;
    text-align: left;
    color: black;
}

.datos-list-card-subtitle{
    font-family: "Libre Franklin";
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: left;

}

.datos-list-card-text{    
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: left;
    color: #000000DE!important;

}

.datos-list-card-tbold{
    font-weight: 700;
}

.ver-btn{ 
    border-radius: 4px;
    color: white!important;
    background-color: $skyBlue;   
    font-size: 13px!important;
    font-weight: 500;
    line-height: 36px;
    letter-spacing: 1.25px;
    text-align: center;
    width: 90px;

}

.edit-btn{ 
    border-radius: 4px;
    color: $skyBlue!important;  
    background-color: $skyBlue;   
    font-size: 13px!important;
    font-weight: 500;
    line-height: 36px;
    letter-spacing: 1.25px;
    text-align: center;

}

.dato-list-pag-active .theme--light.v-pagination .v-pagination__item--active {
	background-color: $darkBlue!important;
}
</style>

