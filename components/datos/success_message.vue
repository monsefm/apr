<template>
    <v-container align="center" class="message-box" >
        <v-row>
             <v-col cols=12 align="center">
                 <v-icon>mdi-party-popper</v-icon> 
                 <h1 class="message-text">{{message}}</h1>  
            </v-col>
            <v-col v-if="opt === 'i' && user && user.institucion != 'SUBDERE' && btn_option === true" cols=12 align="center" class="btn-padding-top"><v-btn class="add-component-btn" color="primary" @click.prevent="addComponents(currentSSR, 'ListadoComps')" >AGREGAR COMPONENTE</v-btn></v-col>
            <v-col v-if="opt === 'p'" cols=12 align="center" class="btn-padding-top"><v-btn class="add-component-btn" color="primary" @click.prevent="addComponents(currentSSR, 'ListadoProyInvs')" >AGREGAR INICIATIVA DE INVERSIÓN</v-btn></v-col>
            <v-col cols=12 align="center"> <v-btn class="home-btn" color="secondary" @click.prevent="goHome">VOLVER AL INICIO</v-btn></v-col>
        </v-row>    
    </v-container>
</template>


<script>
export default{
    props:{
        message:{type:String, default:null},
        currentSSR:{type:String, default:null},
        currentProyect: {type:Number, default:null},
        user:{type:Object, default:null},
        btn_option:{type:Boolean},
        ssr_name: {type:String, default:null},   
        opt: {type:String, default: null}
    }, 
    mounted(){
        console.log(this.currentSSR)
    },    
    methods:{
        goHome(){
            this.$store.commit("component/changeComponent", 'Home');  
        },
        addComponents(code_ssr, comp){
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null);  
            this.$store.commit("component/putID", null);            
            this.$store.commit("component/putTabActived", null);           
            this.$store.commit("component/putStatusData", null); 
            this.$store.commit("component/putSSRoption", null); 
            this.$store.commit("component/putSSRName", null);             
            this.$store.commit("component/putSSRcode", code_ssr);             
            this.$store.commit("component/putSSRName", this.ssr_name);   
            
            if(comp === 'ListadoComps'){this.$store.commit("component/putSSRoption", 'i'); }           
            else if(comp === 'ListadoProyInvs'){
                // console.log('dentro de listadoProyInvs')
                this.$store.commit("component/putSSRoption", 'p'); 
                this.$store.commit("component/putTipoInv", 'p')
                this.$store.commit("component/putIDProyect",this.currentProyect)

                // console.log('ssr: '+this.currentSSR + ' y proyect ID: '+this.currentProyect)
            }
            
            

            this.$store.commit("component/changeComponent", comp);     
            this.$emit('current-component', comp) 
        },         
    }
    

}
</script>

<style lang="scss" scoped>
.message-box{
    margin-top: 4rem;
}
.message-text{
    text-align: center;  
    font-family: 'Libre Franklin';
    font-size: 16px;
    font-weight: 900;
    line-height: 22px;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-top: 0.8rem;

}
.btn-padding-top{
    padding-top: 2.5rem;
}
.add-component-btn{
  border: 1px solid $darkBlue;
  background: linear-gradient(0deg, $darkBlue, $darkBlue),linear-gradient(0deg, $lightGrey, $lightGrey);
  color: white!important;
  text-transform: uppercase;
}

.home-btn{
  color: $darkBlue!important;
  text-transform: uppercase;
}
</style>


