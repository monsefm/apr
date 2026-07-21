<template>
  <div class="panel">
   <Sidebar  @current-component="actualizarValor" />  
    <v-main id="content">        
        <component :is="currentComponent"></component>
    </v-main>
  </div> 
</template>

<script>
import Sidebar from "@/components/sidebar"
import SelectRegister from '@/components/datos/select_ssr';
import Proyecto from '@/components/datos/new_edit_proyect';
import Dato from '@/components/datos/new_edit_dato';
import OptDato from '@/components/datos/new_edit_dato';
import ListadoDatos from '@/components/datos/list';
import OptVer from '@/components/datos/view_more';
import GestorUsers from '@/components/users/list';
import Perfil from '@/components/perfil/user_perfil';
import Tutorial from '@/components/tutorial';
import userNewEdit from '@/components/users/new_edit_user';
import Mapa from '@/components/mapa';
import Home from '@/components/home';
import ListadoComps from '@/components/datos/comps/list';
import FormCaptacion from '@/components/datos/comps/captacion';
import FormAlmacenamiento from '@/components/datos/comps/almacenamiento';
import FormRedes from '@/components/datos/comps/redes';
import FormPtas from '@/components/datos/comps/ptas';
import FormDA from '@/components/datos/comps/derechos_agua';
import FormInv from '@/components/datos/comps/iniciativas_inversion'
import ListadoProyInvs from '@/components/datos/comps/list_proy';
export default {
  components: {Sidebar,SelectRegister,Proyecto,Dato,OptDato,ListadoDatos, OptVer, GestorUsers, Perfil, Tutorial, userNewEdit, Mapa, Home,ListadoComps,FormCaptacion,FormAlmacenamiento, FormRedes, FormPtas, FormDA, FormInv, ListadoProyInvs},
  data () {
    return {         
      currentComponent: 'Home',
      user: null      
    }
  },
  mounted(){
        this.user = this.$auth.$storage.getUniversal("user");        
        // if(this.user && this.user.institucion === 'GORE' || this.user.institucion === 'SUBSSR' || this.user.institucion === 'SUBDERE' || (this.user.perfil === 'ADMIN' && this.user.institucion === '')){ 
        //     this.currentComponent = 'SelectRegister';
        // }
        // else if(this.user && this.user.institucion === 'DGA' || this.user.institucion === 'SEREMI SALUD'){
        //     this.currentComponent = 'Dato';
        // }
        // else if(this.user && (this.user.institucion === 'SISS' || (this.user.perfil === 'USUARIO' && this.user.institucion === ''))){
        //     this.currentComponent = 'ListadoDatos';
        // }
          
    },
  methods:{     
      actualizarValor(val) {
          this.currentComponent = val;  
      },   
  },
}
</script>


<style lang="scss">
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
body{
  background-color: $lightGrey; 
}
       

#content{
  padding-top: 0px!important; 
  
} 
.content-1{
  background: $darkGrey;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.05)
}
.context-box1{
  padding: 0rem 3rem 3.2rem !important;
}

.context-box-loading{
  padding: 2rem 3rem 0rem !important;
}
.context-box1-list{
  padding: 0rem 2rem 1.8rem 3rem!important;
}
.context-box1-new{
  padding: 0rem 3rem 0.2rem !important;
}
.context-box1-icon{
  margin-bottom: -0.5rem;
}
.context-box1-info{
  margin-left: 0.4rem;
}

.context-box1-info2{
  margin-bottom: -2rem;
}
.context-box1-info .content-title{
  color: $darkBlue;
  font-size: 35px;
  font-weight: 600!important;
  line-height: 50px;
  letter-spacing: 0em;
  text-align: left;
  margin-bottom: 0.5rem;
}

.context-box1-search{
    align-self: end;
    text-align: right;
}

.user-subtitle{
  font-size: 0.85rem;
  font-weight: 600;
  text-align: left;
  color: $darkBlue;
  margin-left: 0.2rem;
  text-transform: uppercase;
}
.user-subtitle-detail{
  font-weight: 400!important;
}
.number-subtitle{
  font-size: 0.85rem; 
  text-align: left;
  color: $darkBlue;
  margin-left: 0.2rem;
}

.hidden-dato{
  visibility: hidden;
}
.svg-logo-icon{
  width: 2.2rem;
}

.context-box1-input{
  padding-left: 8rem;
}

.context-box2{
  padding: 0rem 3rem 1rem; 
  background: $lightGrey;
}
.context-box2_2{
  padding: 1rem 3rem 0rem; 
}
.col-nospace{
  margin: 0;
  padding: 0;
}


/* STYLE TABS NEW INGRESO */

.v-tabs-slider-wrapper{
    height: 4px!important;
}


.v-item-group .theme-- .v-slide-group .v-tabs-bar .primary--text{
    background-color: transparent!important;
}

.theme--light.v-tabs > .v-tabs-bar {
  color: $darkBlue!important;
  background-color: $darkGrey;
}

.v-tab--active {
	color: inherit;
	font-weight: 600 !important;
}

.v-breadcrumbs{
  display: block!important;
}
.breadcrumbs-div{
  text-align: right;
}
.breadcrumbs .v-breadcrumbs__item{
  color: $darkBlue;
}

/* STYLE BOTONES */
.new-btn{
  border: 1px solid $btnSuccess;
  background: linear-gradient(0deg, $btnSuccess, $btnSuccess),
  linear-gradient(0deg, $lightGrey, $lightGrey);
  color: white;
  text-transform: uppercase;
}

.delete-btn{
  border: 1px solid $btnError;
  background: linear-gradient(0deg, $btnError, $btnError),
  linear-gradient(0deg, $lightGrey, $lightGrey);
  color: white!important;
  text-transform: uppercase;
}

//.v-text-field--outlined .v-label--active {
//	transform: translateX(-17.5%) translateY(-24px) scale(0.75);
//} 


.col-form-space{
  padding: 4px 12px!important;
}

.col-form-btn{
  padding-top: 2rem;
  padding-bottom: 4rem;
}

.col-form-last-btn{
  padding-top: 2rem;
  padding-bottom: 0rem;
}

.back-subtitle{
  color: $darkBlue;
  font-size: 1rem;
  cursor: pointer;
}

.slide-fade-enter-active {
  transition: all .7s ease;
}
.slide-fade-leave-active {
  transition: all .8s cubic-bezier(1.0, 0.5, 0.8, 1.0);
}
.slide-fade-enter, .slide-fade-leave-to
/* .slide-fade-leave-active below version 2.1.8 */ {
  transform: translateX(-70px);
  opacity: 0;
}

@media(max-width: 1264px){
    #content{
      padding-top: 64px!important;
    }
}

@media(max-width: 960px){
    .context-box1-search{     
        text-align: left;
    }
    .context-box1-input{
      padding-left: 0rem;
    }
}


</style>
