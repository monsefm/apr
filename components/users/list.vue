<template>   
    <div>
        <v-container fluid>
            <v-row class="content-1">                
                <v-col cols=12 md="6">
                    <v-container align="left" class="context-box1" fluid>
                        <div class="context-box1-icon">
                             <LogoIcon /> 
                        </div>
                        <div class="context-box1-info">             
                            <h2 class="content-title">Usuarios</h2> 
                            <p style="margin-bottom: 0.2rem;" class="subtitle-2 user-subtitle hidden-dato">APR: <span class="user-subtitle-detail">APR</span></p> 
                            <p class="subtitle-2 user-subtitle">USUARIO: <span class="user-subtitle-detail">{{accountUser.username}} [{{accountUser.profile}}]</span></p> 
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
                            <v-text-field label="Buscar" v-model="searchTerm" class="context-box1-input" >
                                <v-icon slot="prepend" color="green" >mdi-magnify</v-icon>                                                             
                            </v-text-field>                          
                        </div> 
                    </v-container>                   
                </v-col>                
                <!-- <v-col cols=12 md="6" class="context-box1-search">
                    <v-container align="right" class="context-box1" fluid> 
                                           
                        <div class="context-box1-info context-box1-info2">  
                            <v-text-field label="Buscar" v-model="searchTerm" class="context-box1-input" >
                                <v-icon slot="prepend" color="green" >mdi-magnify</v-icon>                                                             
                            </v-text-field>   
                        </div>      
                    </v-container>
                </v-col> -->
            </v-row>
            <v-row data-aos="fade-right" data-aos-duration="1000">
                <v-col cols=12 align="right">
                    <v-container class="context-box2_2" fluid>
                        <v-btn depressed  class="new-btn" type="outlined" color="success"  @click.prevent="newItem()">Nuevo usuario</v-btn>
                    </v-container>
                </v-col>
                <v-col cols=12>
                    <v-container class="context-box2" fluid>
                        <v-data-table
                            id="users-list-table"
                            :headers="headers"
                            :items="items"
                            class="users-list-table elevation-1"
                            :search="searchTerm"                          
                            loading
                        >                            
                             <template v-slot:item.actions="{ item }">
                                <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <v-icon
                                            class="mr-2"
                                            color="#1976d2"                                            
                                            v-bind="attrs"
                                            v-on="on"
                                            @click="editItem(item)"
                                        >
                                        mdi-pencil
                                        </v-icon>
                                    </template>
                                    <span>Editar</span>
                                </v-tooltip>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <v-icon
                                            class="mr-2"
                                            color="#ff5252"                                       
                                            v-bind="attrs"
                                            v-on="on"
                                             @click="showModaldelete(item)"
                                        >
                                        mdi-delete
                                        </v-icon>
                                    </template>
                                    <span>Eliminar</span>
                                </v-tooltip>   
                            </template>
                        </v-data-table>   
                    </v-container>
                </v-col>
            </v-row>
            <!-- MODAL -->
             <v-dialog v-model="modal_data.dialogDelete" max-width="290px" persistent>
                <v-card class="user-modal-delete">
                    <v-card-title class="text-h5">{{modal_data.title}}</v-card-title>                   
                    <v-card-text class="user-modal-delete-body">{{modal_data.message}}</v-card-text>
                    <v-card-actions class="user_modal-actions">
                    <v-spacer></v-spacer>
                    <v-btn type="outlined" color="link" :loading="loader" :disabled="loader"  @click="closeDelete">Cancel</v-btn>
                    <v-btn class="delete-btn"  color="danger" @click="deleteItem">OK</v-btn>
                    <v-spacer></v-spacer>
                    </v-card-actions>
                </v-card>
            </v-dialog>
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
            headers: [
                { text: 'ID', align: 'start', sortable: false,  value: 'id', class: 'users-table-header'},
                { text: 'Usuario', value: 'username', class: 'users-table-header' },
                { text: 'Email', value: 'email', class: 'users-table-header' },
                { text: 'Institución', value: 'institute', class: 'users-table-header' },
                { text: 'Municipio', value: 'municipio', class: 'users-table-header' },
                { text: 'Perfil', value: 'perfil', class: 'users-table-header' },                
                { text: 'Opciones', sortable: false,  value: 'actions', class: 'users-table-header'},
            ],    
            items: [],
            searchTerm: '',            
            modal_data:{
                title: 'Eliminar usuario',
                message: '',
                dialogDelete: false
            },
            delete_id: null,
            loader: false,
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Gestión de usuarios', component: 'GestorUsers', disabled: true } 
            ]     
        };
    },
    mounted(){
        this.user = this.$auth.$storage.getUniversal("user");
        this.accountUser.username = this.$store.state.login.username;

        if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion === ''){
            this.accountUser.profile = this.$store.state.login.perfil;
        }
        else if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion !== ''){
            this.accountUser.profile = this.$store.state.login.perfil + '-' +this.$store.state.login.institucion;
        }
        else{
             this.accountUser.profile = this.$store.state.login.institucion;
        }        
        if(this.accountUser.profile === '' && !this.$store.state.login.username){
            if(this.user.perfil=== 'ADMIN' && this.user.institucion === ''){
                this.accountUser.profile = this.user.perfil;
            }
            else if(this.user.perfil === 'ADMIN' && this.user.institucion !== ''){
                this.accountUser.profile = this.user.perfil + '-' +this.user.institucion;
            }
            else{
                this.accountUser.profile = this.user.institucion;
            }           
            this.accountUser.username = this.user.username;
        }
        this.getUsers();
    },
    methods:{
        newItem(){
            this.$store.commit("component/changeComponent", 'userNewEdit');  
            this.$store.commit("component/putID", null);         
        },
        editItem(item){
            this.$store.commit("component/changeComponent", 'userNewEdit'); 
            this.$store.commit("component/putID", item['id']); 
        },
        showModaldelete(item){            
            this.modal_data.message = '¿Está seguro de eliminar al usuario ' + item['username'] +'?'
            this.delete_id = item['id'];
            this.modal_data.dialogDelete = true;
        },
        closeDelete(){
            this.modal_data.dialogDelete = false;
        },
        async deleteItem(){
            this.loader = true;
            let header = {
                    headers : {                    
                        'Authorization': this.$auth.strategy.token.get()             
                    }
            }

            await this.$axios.delete('users/'+  this.delete_id + '/', header)
                .then(response => {
                     this.modal_data.dialogDelete = false;
                     this.loader = false; 
                        if(this.delete_id === this.user.id){
                            //salir de sesión
                            this.$toast.success('El usuario ha sido eliminado exitosamente. Al cambiar eliminar tu usuario tu sesión caducará en breve')
                            this.items = [];
                            this.getUsers();
                            setTimeout(() => { this.closeSession()}, 2000)     
                        }
                        else{
                            this.$toast.success('El usuario ha sido eliminado exitosamente')
                            this.items = [];
                            this.getUsers();
                        }
                })
                .catch(error => {
                    this.modal_data.dialogDelete = false;
                    if (error.response) {
                            this.messageError = this.messageError +  error.response.data.message + '\n' ;                     
                            console.log(error.response.data.message);
                        } else if (error.request) {                       
                            console.log(error.request);
                            this.messageError = this.messageError +  error.response.data.message + '\n';
                        } else {                        
                            console.log('Error', error.message);
                            this.messageError = this.messageError +  error.response.data.message + '\n';
                        }   
                    this.loader = false;                         
                    this.$toast.error(this.messageError)
                });
               
        },
        async getUsers(){
            let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
                if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("users/", header)
                    .then(response => {

                        response.data.forEach(item => {                            
                                this.items.push(
                                {
                                    id: item.id,
                                    username: item.username.toUpperCase(),
                                    email: item.email.toUpperCase(),
                                    institute: (item.institucion!== '' && item.institucion !==  null)?item.institucion.toUpperCase():'SIN INSTITUCION',
                                    municipio: (item.municipio!== '' && item.municipio !==  null)?item.municipio.toUpperCase():'SIN MUNICIPIO',
                                    perfil: item.perfil                            
                                }
                            )
                        });

                    
                    });      
                }
        },
         async closeSession(){
            await this.$auth.logout({data: {'refresh': this.$auth.user.refresh}});
            await this.$auth.$storage.removeUniversal("user");  
            this.$store.commit("login/logout");  
            await this.$auth.logout("user");
        }, 
        goComponent(val){
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
        }

    }
}


</script>


<style lang="scss">
#users-list-table table tbody tr td{
    font-size: 13px!important;
    font-weight: 400!important;
    
}
#users-list-table .v-data-footer {
  border-top: thin solid rgba(0, 0, 0, 0.12);
  background-color: $lightGrey!important; 
}
.users-table-header{
    background: $darkBlue!important; 
    border-color: $darkBlue!important; 
    color: #ffffff!important; 
    text-align: left!important;
    font-weight: 650!important;
    font-size: 16px!important;
}

.v-data-table-header__icon, .v-icon .v-data-table-header__icon {
	color: rgba(255, 255, 255, 0.87)!important;
}

.users-list-table th:nth-child(1),
.users-list-table td:nth-child(1) {
  display: none!important;
}

.user-modal-delete{
    background: white!important;
}
.user-modal-delete .v-card__title {
  background: $btnError!important;
  color: white;
}
.user-modal-delete-body{
    color: black!important;
    padding-top: 1.5rem!important;
}
.user_modal-actions{
    padding-bottom: 1rem!important;
}
</style>