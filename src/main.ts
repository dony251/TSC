// ===========1
class User{
    public id: number;
    public name: string;
    public email: string;
    private Password: string;
    public Phone: string;
    protected age: number;

    notebooks:NoteBook[]= []   // ===========5
           constructor(
                id: number,
                name: string,
                email: string,
                Password: string,
                Phone: string,
                age: number
           ){
            if (age < 18 || age > 60) {
                throw new Error("Age must be between 18 and 60")
            }
            this.id = id;
            this.name = name;
            this.email = email;
            this.Password = Password;
            this.Phone = Phone;
            this.age = age
           }
          displayInfo(){
    console.log(`User: ${this.name} - Email: ${this.email}`);
  }

         addNotebook(notebook:NoteBook){
  this.notebooks.push(notebook);
}
          
}

// ===========2
class Admin extends User{

  manageNotes(){
    console.log("Admin can manage notes");
  }

}

// ===========3
class Note{

  id:number;
  title:string;
  content:string;
  userId:number;

  constructor(id:number,title:string,content:string,userId:number){
    this.id = id;
    this.title = title;
    this.content = content;
    this.userId = userId;
  }

  preview(){
    return this.content.substring(0,20);
  }

}
// ===========4
class NoteBook{

  notes: Note[] = [];

  addNote(note:Note){
    this.notes.push(note);
  }

  removeNote(id:number){
    this.notes = this.notes.filter(note => note.id !== id);
  }

}

// ===========7
class Storage<T>{

  items:T[] = [];

  addItem(item:T){
    this.items.push(item);
  }

  removeItem(item:T){
    this.items = this.items.filter(i => i !== item);
  }

  getAllItems(){
    return this.items;
  }

}
//==========Test
const user1 = new User(1,"Dina","dina@mail.com","123","010",20);
user1.displayInfo();