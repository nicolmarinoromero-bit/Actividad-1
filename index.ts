// ============================================
// PROYECTO SEMANAL: MODELADO DE ENTIDADES
// Dominio: Biblioteca
// ============================================

console.log('🏛️ PROYECTO SEMANAL: MODELADO DE ENTIDADES - BIBLIOTECA\n');

// ============================================
// 1. Entidades principales del dominio
// ============================================

// QUÉ: Interface que representa un libro dentro de la biblioteca
// PARA: Modelar la información principal de los libros
// IMPACTO: Permite tipar correctamente los datos y evitar errores
interface Book {
  id: number;
  title: string;
  authorId: number;
  category: BookCategory;
  status: BookStatus;
}

// QUÉ: Interface que representa un autor
// PARA: Relacionar los libros con su autor
// IMPACTO: Facilita la reutilización y normalización de datos
interface Author {
  id: number;
  name: string;
  nationality: string;
}

// ============================================
// 2. Type unions y literales
// ============================================

// QUÉ: Estado posible de un libro
// PARA: Controlar la disponibilidad del libro
// IMPACTO: Evita valores inválidos en el estado
type BookStatus = 'available' | 'loaned' | 'reserved';

// QUÉ: Categorías permitidas para los libros
// PARA: Clasificar los libros por tipo
// IMPACTO: Mejora la consistencia de los datos
type BookCategory = 'Novel' | 'Science' | 'History';

// ============================================
// 3. Funciones tipadas para operaciones básicas
// ============================================

// QUÉ: Lista en memoria de libros
// PARA: Simular una base de datos
// IMPACTO: Permite probar las funciones sin DB real
const books: Book[] = [];

// QUÉ: Función para crear un nuevo libro
// PARA: Registrar libros en la biblioteca
// IMPACTO: Centraliza la creación y asegura tipado correcto
function createBook(
  id: number,
  title: string,
  authorId: number,
  category: BookCategory,
  status: BookStatus
): Book {
  const newBook: Book = {
    id,
    title,
    authorId,
    category,
    status,
  };

  books.push(newBook);
  return newBook;
}

// QUÉ: Función para listar todos los libros
// PARA: Mostrar los libros registrados
// IMPACTO: Facilita la consulta general del catálogo
function listBooks(): Book[] {
  return books;
}

// QUÉ: Función para filtrar libros por estado
// PARA: Consultar libros disponibles, prestados o reservados
// IMPACTO: Mejora la gestión de préstamos
function filterBooksByStatus(status: BookStatus): Book[] {
  return books.filter(book => book.status === status);
}

// ============================================
// 4. Pruebas con datos de ejemplo
// ============================================

// Autores de ejemplo
const author1: Author = { id: 1, name: 'Gabriel García Márquez', nationality: 'Colombiana' };
const author2: Author = { id: 2, name: 'Stephen Hawking', nationality: 'Británica' };

// Crear libros
createBook(1, 'Cien años de soledad', author1.id, 'Novel', 'available');
createBook(2, 'El amor en los tiempos del cólera', author1.id, 'Novel', 'loaned');
createBook(3, 'Breve historia del tiempo', author2.id, 'Science', 'available');

// Mostrar resultados
console.log('📚 Lista de libros:');
console.log(listBooks());

console.log('\n📖 Libros disponibles:');
console.log(filterBooksByStatus('available'));

// ============================================
// 5. Comentario final
// ============================================

// QUÉ: Modelado básico de una biblioteca usando TypeScript
// PARA: Aplicar interfaces, types, unions y funciones tipadas
// IMPACTO: Código más seguro, mantenible y fácil de escalar

console.log('\n🚦 Proyecto ejecutado correctamente');