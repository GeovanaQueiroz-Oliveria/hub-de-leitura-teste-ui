describe('Funcionalidade: Contato', () => {

  beforeEach(() => {
    cy.visit ("/")
  });

  it('Deve preencher formulario de contato com sucesso', () => {
  
    cy.get('[name="name"]').type ('Geovana Queiroz')
    cy.get('[name="email"]').type ('teste@gmail.com')
    cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Mensagem de teste')
    cy.get('#btn-submit').click()
    //Resultado esperado
    cy.contains('Contato enviado com sucesso!').should('exist')
  });
  it('Validar mensagem de erro ao tentar enviar sem preencher o nome', () => { 
    cy.get('[name="name"]').clear()
    cy.get('[name="email"]').type ('teste@gmail.com')
    cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Mensagem de teste')
    cy.get('#btn-submit').click()
  //Resultado esperado
    cy.get('#alert-container').should('contain','Por favor, preencha o campo Nome')
  });

  it('Validar mensagem de erro ao tentar enviar sem preencher e-mail', () => { 
    cy.get('[name="name"]').type ('Geovana Queiroz')
    cy.get('[name="email"]').clear()
    cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Mensagem de teste')
    cy.get('#btn-submit').click()
    //Resultado esperado
    cy.get('#alert-container').should('contain','Por favor, preencha o campo E-mail')
  });

  it('Validar mensagem de erro ao tentar enviar sem selecionar o assunto', () => {

    cy.get('[name="name"]').type ('Geovana Queiroz')
    cy.get('[name="email"]').type ('teste@gmail.com')
    //cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Mensagem de teste')
    cy.get('#btn-submit').click()
    //Resultado esperado
    cy.get('#alert-container').should('contain','Por favor, selecione o Assunto')
   });

  it('Validar mensagem de erro ao tentar enviar sem mensagem', () => {
    
    cy.get('[name="name"]').type ('Geovana Queiroz')
    cy.get('[name="email"]').type ('teste@gmail.com')
    cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').clear()
    cy.get('#btn-submit').click()
    //Resultado esperado
    cy.get('#alert-container').should('contain','Por favor, escreva sua Mensagem')
  });

});