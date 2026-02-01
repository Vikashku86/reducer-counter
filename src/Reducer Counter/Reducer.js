function Reducer (state,action){
switch (action.type) {
    case "ADD":{
      return{
        ...state,
        count:state.count+1
      }
    }

    case "SUB":{
       if(state.count==0){
         return state
       }else{
             return {
                ...state,
             count:state.count-1
       }

       }
    }

   case "RESET":{
   return {
    ...state,
     count : 0
   }        
    }

    default:{
     return state
    }
        
}
}

export default Reducer