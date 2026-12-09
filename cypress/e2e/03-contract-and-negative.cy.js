describe('Restful Booker — contrato, autorização e negativos', () => {
  let bookingId
  let token

  before(() => {
    cy.createToken().then((value) => {
      token = value
    })
  })

  afterEach(() => {
    if (bookingId && token) {
      cy.deleteBooking(bookingId, token).then(() => {
        bookingId = undefined
      })
    }
  })

  it('preserva tipos e campos do contrato ao criar uma reserva', () => {
    cy.fixture('booking').then((booking) => {
      cy.createBooking({ ...booking, firstname: `Contract${Date.now()}` }).then(
        ({ bookingid, booking: created }) => {
          bookingId = bookingid
          expect(created).to.have.all.keys(
            'firstname',
            'lastname',
            'totalprice',
            'depositpaid',
            'bookingdates',
            'additionalneeds',
          )
          expect(created.firstname).to.be.a('string')
          expect(created.totalprice).to.be.a('number')
          expect(created.depositpaid).to.be.a('boolean')
          expect(created.bookingdates).to.have.all.keys('checkin', 'checkout')
        },
      )
    })
  })

  it('impede alteração sem autenticação', () => {
    cy.fixture('booking').then((booking) => {
      cy.createBooking({ ...booking, firstname: `NoAuth${Date.now()}` }).then(
        ({ bookingid }) => {
          bookingId = bookingid
          cy.request({
            method: 'PATCH',
            url: `/booking/${bookingId}`,
            headers: { 'Content-Type': 'application/json' },
            body: { additionalneeds: 'Unauthorized change' },
            failOnStatusCode: false,
          }).then((response) => {
            expect(response.status).to.eq(403)
          })
        },
      )
    })
  })

  it('retorna 404 para reserva inexistente', () => {
    cy.getBooking(999999999, false).its('status').should('eq', 404)
  })

  it.skip('explorar validações de campos obrigatórios e datas inválidas', () => {
    // Exercício: envie campos ausentes, tipos incorretos e checkout anterior ao checkin.
    // Primeiro observe o comportamento. Depois transforme somente regras confirmadas
    // pelo contrato em assertions determinísticas.
  })
})
