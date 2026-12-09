describe('Restful Booker — smoke e autenticação', () => {
  it('responde ao health check', () => {
    cy.request('/ping').then((response) => {
      expect(response.status).to.eq(201)
      expect(response.duration, 'tempo de resposta em ms').to.be.lessThan(5000)
    })
  })

  it('lista identificadores de reservas', () => {
    cy.request('/booking').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.headers['content-type']).to.include('application/json')
      expect(response.body).to.be.an('array')
      if (response.body.length > 0) {
        expect(response.body[0]).to.have.property('bookingid')
        expect(response.body[0].bookingid).to.be.a('number')
      }
    })
  })

  it('gera token com credenciais válidas', () => {
    cy.createToken()
  })

  it('rejeita credenciais inválidas sem gerar token', () => {
    cy.request({
      method: 'POST',
      url: '/auth',
      body: { username: 'invalid', password: 'invalid' },
      headers: { 'Content-Type': 'application/json' },
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.deep.equal({ reason: 'Bad credentials' })
      expect(response.body).not.to.have.property('token')
    })
  })
})
