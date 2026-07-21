<template>
    <aside>
        <v-app>         
            <v-navigation-drawer 
            class="sidebar-style"          
            v-model="drawer"
            :mini-variant="miniVariant"     
            fixed   
            app
            >   
                <v-bottom-navigation id="tour1" ref="tour1" class="sidebar-btnmenu-new">                   
                    <!-- <Logo class="btnlogo-new" />      -->
                    <Logo2 class="btnlogo-new" />                                            
                    <v-btn class="mdimenu-new" @click.stop="miniVariant = !miniVariant"> 
                      <v-icon color="#ffffff">mdi-menu</v-icon>
                    </v-btn>                      
                </v-bottom-navigation>              
                <v-list style="padding-top:1.5rem;">  
                    <v-list-item id="tour2" ref="tour2" @click="selectComponent('Home')">
                        <v-list-item-action><v-icon color="#ffffff" >mdi-home</v-icon></v-list-item-action>
                        <v-list-item-content><v-list-item-title>Inicio</v-list-item-title></v-list-item-content>
                    </v-list-item>
                    <v-list-item v-if="user && ((user.institucion !== 'SISS' && user.institucion !== 'DGA' && user.institucion !== 'SEREMI SALUD') && !(user.perfil === 'USUARIO' && user.institucion === ''))"  id="tour3" ref="tour3" class="v-step-1" @click="selectComponent(register_component)">
                        <v-list-item-action><v-icon color="#ffffff" >mdi-database-plus</v-icon></v-list-item-action>
                        <v-list-item-content><v-list-item-title>Nuevo registro</v-list-item-title></v-list-item-content>
                    </v-list-item>              
                    <v-list-item id="tour4" ref="tour4" @click="selectComponent('ListadoDatos')">
                        <v-list-item-action><v-icon color="#ffffff" >mdi-data-matrix</v-icon></v-list-item-action>
                        <v-list-item-content><v-list-item-title>Registros activos</v-list-item-title></v-list-item-content>
                    </v-list-item>
                     <v-list-item id="tour5" ref="tour5" @click="selectComponent('Mapa')">
                        <v-list-item-action><v-icon color="#ffffff" >mdi-earth</v-icon></v-list-item-action>
                        <v-list-item-content><v-list-item-title>Visor cartográfico</v-list-item-title></v-list-item-content>
                    </v-list-item>
                    <v-list-item id="tour6" ref="tour6" @click="selectComponent('GestorUsers')" v-if="($store.state.login.perfil === 'ADMIN') || (user && user.perfil === 'ADMIN')">
                        <v-list-item-action><v-icon color="#ffffff" >mdi-account-group</v-icon></v-list-item-action>
                        <v-list-item-content><v-list-item-title>Gestión de usuarios</v-list-item-title></v-list-item-content>
                    </v-list-item>
                    <v-list-item id="tour7" ref="tour7"  @click="selectComponent('Perfil')" v-if="($store.state.login.perfil === 'USUARIO') || (user && user.perfil === 'USUARIO')" > 
                        <v-list-item-action><v-icon color="#ffffff" >mdi-account-edit</v-icon></v-list-item-action>
                        <v-list-item-content><v-list-item-title>Perfil</v-list-item-title></v-list-item-content>
                    </v-list-item>
                    <v-list-item id="tour8" ref="tour8" @click="selectComponent('Tutorial')">
                        <v-list-item-action><v-icon color="#ffffff" >mdi-palette-swatch</v-icon></v-list-item-action>
                        <v-list-item-content><v-list-item-title>Tutoriales</v-list-item-title></v-list-item-content>
                    </v-list-item>
                     <v-list-item id="tour9" ref="tour9" @click="Logout">
                        <v-list-item-action><v-icon color="#ffffff" >mdi-logout</v-icon></v-list-item-action>
                        <v-list-item-content><v-list-item-title>Cerrar Sesión</v-list-item-title></v-list-item-content>
                    </v-list-item> 
                </v-list>
            </v-navigation-drawer>  
            <v-app-bar
            :clipped-left="clipped"
            fixed
            app
            class="sidebar-movil"
            >
                <v-app-bar-nav-icon color="#ffffff" @click.stop="drawer = !drawer" />
                 <v-btn
                    icon
                    @click.stop="miniVariant = !miniVariant"                    
                >
                    <v-icon color="#ffffff">mdi-{{ `chevron-${miniVariant ? 'right' : 'left'}` }}</v-icon>
                </v-btn>     
                <v-bottom-navigation style="background-color:#0B183A; margin-right: 50px; margin-bottom:0.5rem;">                   
                    <Logo2 />    
                </v-bottom-navigation>   
            </v-app-bar> 
        </v-app> 

        <!-- Inicio de VUE-TOUR -->
        <v-tour name="myTour" :steps="steps" :options="myOptions" :callbacks="myCallbacks"></v-tour>        
    </aside>
</template>

<script>
import Logo from "@/assets/icons/logo_blanco";
import Logo2 from "@/assets/icons/logo_blanco_new";
import LogoIcon from "@/assets/icons/logo_icon"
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
  components: {Logo, Logo2, LogoIcon, SelectRegister, Dato,OptDato,Proyecto, ListadoDatos, OptVer, GestorUsers, Perfil, Tutorial, userNewEdit, Mapa, Home, ListadoComps,FormCaptacion,FormAlmacenamiento, FormRedes, FormPtas, FormDA, FormInv,ListadoProyInvs},
  data () {
    return {  
      value: 'recent',
      tourStarted: false,   //variable de VUE-TOUR
      drawer: true,
      fixed: false,      
      miniVariant: false,
      clipped: false,
      user: null, 
      register_component: null,
      listComponents: ['', 'Home', 'RegistroOption', 'ListadoDatos', 'Mapa', 'GestorUsers', 'Tutorial'],
      // Opciones de VUE-TOUR.
      myOptions: {
          useKeyboardNavigation: false,
          labels: {
            buttonSkip: 'Saltar tour',
            buttonPrevious: 'Anterior',
            buttonNext: 'Siguiente',
            buttonStop: 'Cerrar'
          }
      },
      myCallbacks: {
        onPreviousStep: this.prevStepAction,
        onNextStep: this.nextStepAction
      }, 
      //   STEPS de VUE-TOUR
      step_perfil: {
             target: '#tour7',
             header: {
               title: '<strong>Perfil</strong>',
            },
             content: 'Seccion dedicada a la modificación de datos del perfil de usuario. Accesible por los usuarios de las instituciones.',
             params: {
               placement: 'left'
             }
      },      
      steps: [
          {
            target: '#tour1',            
            header: {
              title: '¡Bienvenido a la web de <strong>SSR los Lagos</strong>!',
            },
            content: `A continuación se les dará una breve introducción de cada opción del <strong>Menú</strong>`,
            params: {
              placement: 'left'
            }
        },
         {
            target: '#tour2',            
            header: {
              title: 'Inicio',
            },
            content: `Página principal de la web. Saluda al usuario y entrega acceso a las principales opciones`,
            params: {
              placement: 'left'
            }
        },
          {
            target: '#tour3',            
            header: {
              title: '<strong>Nuevo registro</strong>',
            },
            content: 'Sección de ingreso de los registros SSR, por medio de su estado:\n <strong>Fase de Proyecto</strong> y <strong>Funcionamiento</strong>.\n Cada una con diversos datos para completar.',
            params: {
              placement: 'left'
            }
          },
          {
            target: '#tour4',            
            header: {
              title: '<strong>Registros activos</strong>',
            },
            content: 'Sección que enlistará los registros guardados previamente, divido a su estado. Ambos tendrán las funciones de edición y vista en detalle.',
            params: {
              placement: 'left'
            }
          },
          {
            target: '#tour5',            
            header: {
              title: '<strong>Visor cartográfico</strong>',
            },
            content: 'Sección que mostrará el visor de Mapstore conectado a la plataforma.',
            params: {
              placement: 'left'
            }
          },
          {
            target: '#tour6',            
            header: {
              title: '<strong>Gestión de usuarios</strong>',
            },
            content: 'Sección que enlista a los usuarios registrados y permite gestionarlos. Sólo un administrador puede acceder.',
            params: {
              placement: 'left'
            }
          },         
          {
            target: '#tour8',            
            header: {
              title: '<strong>Tutoriales</strong>',
            },
            content: 'Sección que almacenará diversos recursos que te mostrará la plataforma y como utilizarla correctamente.',
            params: {
              placement: 'left'
            }
          },
          {
            target: '#tour9',            
            header: {
              title: '<strong>Cerrar Sesión</strong>',
            },
            content: 'Permite <strong>cerrar</strong> la sesión actual.',
            params: {
              placement: 'left'
            }
          },
        ], 
    }
  },
  mounted(){
    let steps_filter = []        
        this.user = this.$auth.$storage.getUniversal("user")    
         
        if(this.user.institucion === 'GORE' || this.user.institucion === 'SUBSSR' || this.user.institucion === 'SUBDERE' || (this.user.perfil === 'ADMIN' && this.user.institucion === '')){ 
            this.register_component = 'SelectRegister';
        }
        else if(this.user.institucion === 'DGA' /*|| this.user.institucion === 'SEREMI SALUD'*/){
            this.register_component = 'Dato';
            const index = this.steps.findIndex((step) => step.target === '#tour3');
            if(index !== -1){
              this.steps[index].content = 'Sección de ingreso de los datos de una SSR en funcionamiento, dividida en dos partes:\n <strong>Caracterización</strong> e <strong>Infraestructura</strong>';
            }           
        }
        else {
            this.register_component = '';             
            steps_filter = this.steps.filter((item) => item.target !== '#tour3')
            this.steps = steps_filter;
            this.listComponents = ['','Home', 'ListadoDatos', 'Mapa', 'GestorUsers', 'Tutorial']
        }
       
        
        //Elegir used option en tour
        if((this.$store.state.login.perfil === 'USUARIO') || (this.user && this.user.perfil === 'USUARIO')){
            const index = this.steps.findIndex((step) => step.target === '#tour5');
            
            if (index !== -1) {
              // Reemplazar el elemento en la posición encontrada con el nuevo objeto step_perfil
              this.steps[index+1] = this.step_perfil;
              this.listComponents[index+1] = 'Perfil';
            } 
            // this.steps[4] = this.step_perfil;
            // this.listComponents[4] = 'Perfil';
        }    
        this.tourStarted = false; 
        // this.startTour(); 
               
  },
  methods:{
    async Logout(){            
            await this.$auth.logout({data: {'refresh': this.$auth.user.refresh}});
            await this.$auth.$storage.removeUniversal("user");  
            this.$store.commit("login/logout");  
            await this.$auth.logout("user");            
    },
    selectComponent(val) {  
        this.$store.commit("component/putIDProyect", null); 
        this.$store.commit("component/putSSRcode", null); 
        this.$store.commit("component/changeComponent", val);     
        this.$emit('current-component',val)         
    },  
    //Gatillo de VUE-TOUR (Dejo la funcion por si lo quieres limitar al primer inicio de sesion mediante una funcion extra.)
    startTour() {
      if (!this.tourStarted) {
        this.$tours['myTour'].start();
        this.tourStarted = true;
      }
    },
     prevStepAction(currentStep) {   
      // console.log('prev: '+currentStep)  
      if(currentStep - 1 === 2){
        var component_step = (this.listComponents[2] === 'RegistroOption')?this.register_component:this.listComponents[2];
        this.selectComponent(component_step);
      }
      else if(currentStep - 1 > 2 || currentStep - 1 === 1){
         this.selectComponent(this.listComponents[currentStep - 1])
      }      
    },
    nextStepAction(currentStep) { 
      // console.log('next: '+currentStep)      
      if(currentStep + 1 < this.listComponents.length){
        if(currentStep + 1 === 2){
          var component_step = (this.listComponents[2] === 'RegistroOption')?this.register_component:this.listComponents[2];
          this.selectComponent(component_step);
        }
        else{
          this.selectComponent(this.listComponents[currentStep + 1])
        }        
      }     
    }
  },  
  watch:{   
       "$store.state.component.currentComponent": function(component){       
          this.$emit('current-component',component) 
    }
  }
}
</script>

<style lang="scss">
.sidebar-style{   
    background-color: $darkBlue!important;
}
.v-application--wrap{
    min-height: 0vh!important;
}

.sidebar-movil{
    display: none!important;
    background-color: $darkBlue!important;
    color: white;
    transition: 0.2s ease-out;
    
}
.svg-logo{
    width: auto !important;
    height: 3.1vw !important;
    margin-left: -0.5rem !important;
}
.v-list-item__title {
	color: white !important;
}

.sidebar-btnmenu-new{
  display: block;
  transition: 0.2s ease-out;
  background-color: $darkBlue!important;
}
.mdimenu-new{
  margin-right:0.5rem!important;
}
.btnlogo-new{
  margin-top:0.2rem;
  margin-left: 0.5rem!important;
}

.theme--light.v-list-item:hover{
  background-color: rgba($color: $skyBlue, $alpha: 0.4);
}

.theme--light.v-list-item:not(.v-list-item--active):not(.v-list-item--disabled) {
	color: $skyBlue!important;
}

// Estilo de VUE-TOUR
// .vt-step {
//     /* Color de fondo del VUE-TOUR */
//     background-color: #f1f1f1 ;
//     /* Color del texto del VUE-TOUR */
//     color: #333;
//     }

.v-step__header[data-v-54f9a632] {	
	background-color: $darkBlue!important;	
  font-size: 1rem!important; 
  text-align: center !important;
}

.v-step[data-v-54f9a632]{   
    background: $skyBlue!important;   
    color: white!important;
    font-size: 0.9rem!important;
    text-align: justify!important;
    transition: 0.2s ease-out!important;
}

.v-step__content[data-v-54f9a632] {
	margin: 1rem 0 1rem 0;
}

.v-step__arrow[data-v-54f9a632], .v-step__arrow[data-v-54f9a632]::before {
	background: $darkBlue!important;	
}

@media(max-width: 1264px){   
     .sidebar-btnmenu-new{
        display: none!important;
        transition: 0.2s ease-out;
    }
    .sidebar-movil{
        display: block!important;
        transition: 0.2s ease-out;
    }
    .svg-logo{
        width: auto !important;
        height: 4vh !important;
        margin-left: 0rem !important;
    }  
}
</style>
