const id = `Esp32${Math.floor(Math.random() * 900)}`

const url = 'broker.hivemq.com'
const porta = 8884
const web = new Paho.MQTT.Client(url, porta, id)

const divVerde = document.getElementById('verde')
const divVermelho = document.getElementById('vermelho')

web.onMessageArrived = function(message) {
    const corpo = message.payloadString;

    if (corpo == 'verde') {
        divVerde.style.backgroundColor = 'green'
    }

    if (corpo == 'vermelho') {
        divVermelho.style.backgroundColor = 'red'
    }

    if (corpo == 'verdeDesligar') {
        divVerde.style.backgroundColor = 'white'
    }

    if (corpo == 'vermelhoDesligar') {
        divVermelho.style.backgroundColor = 'white'
    }


}

web.connect({
    timeout: 2000,
    useSSL: true,
    onSuccess: function() {
        alert('Conectado com sucesso!')

        const topicoLigar = 'senai/girighi/ligar'
        web.subscribe(topicoLigar)

        const topicoDesligar = 'senai/girighi/desligar'
        web.subscribe(topicoDesligar)
    },
    onFailure: function() {
        alert('Erro ao conectar no Broker')
    }

});

