describe('Restful Booker — ciclo de vida da reserva', () => {
  let token
  let bookingId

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

  it('cria, consulta, altera parcialmente e exclui uma reserva', () => {
    cy.fixture('booking').then((baseBooking) => {
      const uniqueBooking = {
        ...baseBooking,
        firstname: `QA${Date.now()}`,
      }

      cy.createBooking(uniqueBooking).then(({ bookingid, booking }) => {
        bookingId = bookingid
        expect(booking).to.deep.equal(uniqueBooking)

        cy.getBooking(bookingId).then((getResponse) => {
          expect(getResponse.status).to.eq(200)
          expect(getResponse.body).to.deep.equal(uniqueBooking)
        })

        cy.request({
          method: 'PATCH',
          url: `/booking/${bookingId}`,
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Cookie: `token=${token}`,
          },
          body: { additionalneeds: 'Late checkout' },
        }).then((patchResponse) => {
          expect(patchResponse.status).to.eq(200)
          expect(patchResponse.body.additionalneeds).to.eq('Late checkout')
          expect(patchResponse.body.firstname).to.eq(uniqueBooking.firstname)
        })

        cy.deleteBooking(bookingId, token).then((deleteResponse) => {
          expect(deleteResponse.status).to.eq(201)
          bookingId = undefined
        })

        cy.getBooking(bookingid, false).its('status').should('eq', 404)
      })
    })
  })
})
