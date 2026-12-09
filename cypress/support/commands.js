const apiHeaders = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
}

Cypress.Commands.add('createToken', () => {
  return cy
    .request({
      method: 'POST',
      url: '/auth',
      headers: apiHeaders,
      body: { username: 'admin', password: 'password123' },
      log: false,
    })
    .then(({ status, body }) => {
      expect(status, 'status da autenticação').to.eq(200)
      expect(body.token, 'token').to.be.a('string').and.not.be.empty
      return body.token
    })
})

Cypress.Commands.add('createBooking', (booking) => {
  return cy
    .request({
      method: 'POST',
      url: '/booking',
      headers: apiHeaders,
      body: booking,
    })
    .then((response) => {
      expect(response.status, 'status de criação').to.eq(200)
      expect(response.body.bookingid, 'bookingid').to.be.a('number')
      return response.body
    })
})

Cypress.Commands.add('deleteBooking', (bookingId, token) => {
  return cy.request({
    method: 'DELETE',
    url: `/booking/${bookingId}`,
    headers: {
      ...apiHeaders,
      Cookie: `token=${token}`,
    },
    failOnStatusCode: false,
  })
})

Cypress.Commands.add('getBooking', (bookingId, failOnStatusCode = true) => {
  return cy.request({
    method: 'GET',
    url: `/booking/${bookingId}`,
    headers: apiHeaders,
    failOnStatusCode,
  })
})
